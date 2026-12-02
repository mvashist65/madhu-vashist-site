import { TWIN_SYSTEM_PROMPT } from "@/lib/twin-prompt";
import { MAX_MESSAGE_CHARS, MAX_TURNS, type ChatMessage } from "@/lib/twin-limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 32_000;
const MAX_ASSISTANT_CHARS = 4_000;
const MAX_REPLY_TOKENS = 450;
const FIRST_BYTE_TIMEOUT_MS = 30_000;
const TOTAL_TIMEOUT_MS = 120_000;

// Small in-memory limiter: enough for a personal site on one server process.
const WINDOW_MS = 5 * 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) hits.clear();
  return false;
}

function json(status: number, error: string) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 60) return null;

  const messages: ChatMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const text = content.trim();
    if (!text) return null;
    if (role === "user" && text.length > MAX_MESSAGE_CHARS) return null;
    messages.push({ role, content: text.slice(0, MAX_ASSISTANT_CHARS) });
  }
  if (messages[messages.length - 1].role !== "user") return null;

  // Keep the most recent turns, starting on a user message.
  let recent = messages.slice(-MAX_TURNS);
  while (recent.length > 0 && recent[0].role !== "user") recent = recent.slice(1);
  return recent.length > 0 ? recent : null;
}

export async function POST(request: Request) {
  // Only this site's own pages may call the endpoint.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      return json(403, "forbidden");
    }
    if (!host || originHost !== host) return json(403, "forbidden");
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json(415, "unsupported");
  }

  const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(client)) return json(429, "rate_limited");

  const baseUrl = process.env.TWIN_LLM_BASE_URL;
  const model = process.env.TWIN_LLM_MODEL;
  if (!baseUrl || !model) return json(503, "offline");

  let messages: ChatMessage[] | null = null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json(413, "too_large");
    messages = parseMessages(JSON.parse(text));
  } catch {
    messages = null;
  }
  if (!messages) return json(400, "invalid");

  const upstreamAbort = new AbortController();
  const stop = () => upstreamAbort.abort();
  request.signal.addEventListener("abort", stop);
  const firstByteTimer = setTimeout(stop, FIRST_BYTE_TIMEOUT_MS);
  const totalTimer = setTimeout(stop, TOTAL_TIMEOUT_MS);
  const cleanup = () => {
    clearTimeout(firstByteTimer);
    clearTimeout(totalTimer);
    request.signal.removeEventListener("abort", stop);
  };

  let upstream: Response;
  try {
    upstream = await fetch(`${baseUrl.replace(/\/+$/, "")}/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: upstreamAbort.signal,
      body: JSON.stringify({
        model,
        stream: true,
        temperature: 0.3,
        top_p: 0.9,
        max_tokens: MAX_REPLY_TOKENS,
        cache_prompt: true,
        chat_template_kwargs: { enable_thinking: false },
        messages: [{ role: "system", content: TWIN_SYSTEM_PROMPT }, ...messages],
      }),
    });
  } catch {
    cleanup();
    return json(503, "offline");
  }
  clearTimeout(firstByteTimer);

  if (!upstream.ok || !upstream.body) {
    cleanup();
    stop();
    return json(503, "offline");
  }

  // Turn the model server's event stream into plain text. Only answer text is
  // forwarded; reasoning tokens and everything else are dropped.
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) {
            cleanup();
            controller.close();
            return;
          }
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          let out = "";
          let finished = false;
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              finished = true;
              break;
            }
            try {
              const delta = JSON.parse(data)?.choices?.[0]?.delta?.content;
              if (typeof delta === "string") out += delta;
            } catch {
              // Ignore malformed chunks.
            }
          }
          if (out) controller.enqueue(encoder.encode(out));
          if (finished) {
            cleanup();
            stop();
            controller.close();
            return;
          }
          if (out) return;
        }
      } catch {
        cleanup();
        controller.error(new Error("stream interrupted"));
      }
    },
    cancel() {
      cleanup();
      stop();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Content-Type-Options": "nosniff",
      "X-Accel-Buffering": "no",
    },
  });
}
