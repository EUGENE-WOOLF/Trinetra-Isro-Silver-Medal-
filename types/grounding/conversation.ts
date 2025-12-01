export type ChatContentItem =
  | { type: "text"; text: string }
  | { type: "image"; image: string }
  | { type: "dimensions"; height: number; width: number };

export type ChatMessageForModel = {
  role: "user" | "assistant";
  content: ChatContentItem[];
};
