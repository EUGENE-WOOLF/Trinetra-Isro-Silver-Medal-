export type ChatContentItem =
  | { type: "text"; text: string }
  | { type: "image"; image: string };

export type ChatMessageForModel = {
  role: "user" | "assistant";
  content: ChatContentItem[];
};
