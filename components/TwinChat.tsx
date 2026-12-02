"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { MAX_MESSAGE_CHARS, MAX_TURNS, type ChatMessage } from "@/lib/twin-limits";

const STARTERS = [
  "Give me the two-minute version of your career.",
  "What ERP experience do you have?",
  "How did you move into AI?",
  "What kind of role are you looking for?",
];

const ERRORS: Record<string, string> = {
  offline: "The twin is offline right now. The model behind it isn't reachable, so try again later.",
  rate_limited: "That's a lot of questions in a short time. Give it a few minutes and ask again.",
  interrupted: "The answer was cut off. Ask again to retry.",
  failed: "The twin couldn't answer that. Ask again to retry.",
};

type Status = "idle" | "waiting" | "streaming";

export default function TwinChat({ firstName }: { firstName: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const sendClickedAt = useRef(-Infinity);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const busy = status !== "idle";

  // Keep the newest text in view while it streams.
  useEffect(() => {
    const log = logRef.current;
    if (log && messages.length > 0) log.scrollTop = log.scrollHeight;
  }, [messages, status, error]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;

    const history: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(history);
    setDraft("");
    setError(null);
    setStatus("waiting");

    const controller = new AbortController();
    abortRef.current = controller;
    let answer = "";
    // "Start over" drops the running request. From then on this call must
    // leave the cleared chat alone.
    const dropped = () => abortRef.current !== controller;
    // Take the unanswered question out of the chat and put it back in the box
    // for another try, unless the visitor has typed something else meanwhile.
    const putQuestionBack = () => {
      setMessages(messages);
      setDraft((current) => (current.trim() ? current : text));
    };

    try {
      const response = await fetch("/api/twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-MAX_TURNS) }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        let code = "failed";
        try {
          code = (await response.json()).error ?? code;
        } catch {
          // Keep the generic message.
        }
        if (dropped()) return;
        setError(ERRORS[code] ?? ERRORS.failed);
        putQuestionBack();
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        if (answer) {
          setStatus("streaming");
          setMessages([...history, { role: "assistant", content: answer }]);
        }
      }
      if (!answer.trim()) {
        setError(ERRORS.failed);
        putQuestionBack();
      }
    } catch {
      if (dropped()) return;
      // Stopped by the visitor, or the connection dropped: keep any partial
      // answer. With no answer at all, take the question back out of the
      // history so it doesn't colour the next one.
      if (!controller.signal.aborted) setError(answer ? ERRORS.interrupted : ERRORS.offline);
      if (!answer.trim()) putQuestionBack();
    } finally {
      if (!dropped()) {
        abortRef.current = null;
        setStatus("idle");
      }
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  // Ask and Stop are one button that changes under the pointer, so both clicks
  // of a double-click land on it. A click that comes within half a second of
  // the last one therefore does nothing. Otherwise a double-click on Stop
  // would cancel and then send again, and a double-click on Ask would send and
  // then cancel.
  function isRepeatClick(event: MouseEvent<HTMLButtonElement>) {
    return event.timeStamp - sendClickedAt.current < 500;
  }

  function onAskClick(event: MouseEvent<HTMLButtonElement>) {
    // Cancelling the click stops the browser from submitting the form.
    if (isRepeatClick(event)) event.preventDefault();
    // Every click restarts the half second, so a run of quick clicks never sends.
    sendClickedAt.current = event.timeStamp;
  }

  function onStopClick(event: MouseEvent<HTMLButtonElement>) {
    // This same button turns back into "Ask" as soon as the request is
    // cancelled. Without this line the browser would finish the click by
    // submitting the form, and send the question again.
    event.preventDefault();
    // An ignored click does not restart the half second, so steady clicking
    // on Stop still gets through.
    if (isRepeatClick(event)) return;
    sendClickedAt.current = event.timeStamp;
    stop();
  }

  function reset() {
    // Drop the running request before clearing, so it cannot put anything back.
    const running = abortRef.current;
    abortRef.current = null;
    running?.abort();
    setMessages([]);
    setError(null);
    setDraft("");
    setStatus("idle");
    inputRef.current?.focus();
  }

  return (
    <div className="chat">
      <div className="chat__bar">
        <p className="chat__who">
          <span className="chat__dot" data-busy={busy} aria-hidden="true" />
          {firstName}&rsquo;s digital twin
          <span className="chat__tag">AI</span>
        </p>
        {messages.length > 0 ? (
          <button type="button" className="chat__reset" onClick={reset}>
            Start over
          </button>
        ) : null}
      </div>

      <div
        className="chat__log"
        ref={logRef}
        data-empty={messages.length === 0}
        role="log"
        aria-live="polite"
        aria-label="Conversation with the digital twin"
        tabIndex={0}
      >
        {messages.length === 0 ? (
          <div className="chat__empty">
            <p>Ask about roles, dates, skills or what I&rsquo;m looking for next. Or start with one of these:</p>
            <ul className="chat__starters">
              {STARTERS.map((starter) => (
                <li key={starter}>
                  <button type="button" onClick={() => ask(starter)} disabled={busy}>
                    {starter}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ol className="chat__messages">
            {messages.map((message, index) => (
              <li key={index} className="chat__message" data-role={message.role}>
                <span className="chat__speaker">{message.role === "user" ? "You" : "Twin"}</span>
                <p>{message.content}</p>
              </li>
            ))}
            {status === "waiting" ? (
              <li className="chat__message" data-role="assistant">
                <span className="chat__speaker">Twin</span>
                <p className="chat__thinking">Thinking</p>
              </li>
            ) : null}
          </ol>
        )}
        {error ? (
          <p className="chat__error" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <form
        className="chat__form"
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
      >
        <label className="chat__label" htmlFor="twin-question">
          Your question
        </label>
        <textarea
          id="twin-question"
          ref={inputRef}
          rows={2}
          maxLength={MAX_MESSAGE_CHARS}
          placeholder="Ask about my career"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              ask(draft);
            }
          }}
        />
        {busy ? (
          <button type="button" className="btn btn--outline chat__send" onClick={onStopClick}>
            Stop
          </button>
        ) : (
          <button
            type="submit"
            className="btn btn--cobalt chat__send"
            disabled={!draft.trim()}
            onClick={onAskClick}
          >
            Ask
          </button>
        )}
      </form>
    </div>
  );
}
