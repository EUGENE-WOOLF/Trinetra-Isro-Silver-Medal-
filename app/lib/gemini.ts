import { GoogleGenerativeAI } from "@google/generative-ai";

export const ai = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_KEY!);

export const model = ai.getGenerativeModel({
  model: "gemini-2.0-flash",
});
