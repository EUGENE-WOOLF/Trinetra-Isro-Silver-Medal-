import { NextRequest } from "next/server";
import { sendMessage } from "@/lib/custom-model-answer";
export async function POST(req: NextRequest) {
  const { prompt } = await req.json();

  const model = await sendMessage(); // load / fine-tuned / custom config

  const result = await model.generateStream({ prompt });

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of result.stream) {
        controller.enqueue(encoder.encode(chunk.text));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
