// Shared by the chat form and the API route.
export const MAX_MESSAGE_CHARS = 600;
export const MAX_TURNS = 16;

export type ChatMessage = { role: "user" | "assistant"; content: string };
