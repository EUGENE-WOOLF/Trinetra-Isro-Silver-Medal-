"use client";

import ReactMarkdown from "react-markdown";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { prettyLog } from "@/lib/devLogger";
import { useChatStore } from "@/stores/chatStore";
import { useImageStore } from "@/stores/imageStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";
import { useConversationStore } from "@/stores/conversationStore";

import { runAnalysis } from "@/lib/apiRunAnalysis";
import GraphMessage from "./GraphMessage";

import type { Message } from "@/stores/chatStore";
import type { ChatMessageForModel } from "@/types/grounding/conversation";

export default function ChatSection() {
  const { messages, addMessage, updateMessage, setLoading, reset } =
    useChatStore();

  const addConvMessage = useConversationStore((s) => s.addMessage);
  const getConvMessages = useConversationStore((s) => s.messages);

  const [input, setInput] = useState("");

  // Reset chat UI on unmount (optional)
  useEffect(() => {
    return () => reset();
  }, [reset]);

  async function sendMessage() {
    if (!input.trim()) return;

    // -----------------------------------
    // 1. Add UI user message (chat bubble)
    // -----------------------------------
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userMsg);

    // -----------------------------------
    // 2. Add MODEL-format user message to conversationStore
    // -----------------------------------
    const imageStore = useImageStore.getState();

    const modelUserMessage: ChatMessageForModel = {
      role: "user",
      content: [
        ...(imageStore.imageUrl
          ? [
              {
                type: "image" as const,
                image: imageStore.imageUrl,
              },
            ]
          : []),
        {
          type: "text",
          text: input,
        },
      ],
    };

    addConvMessage(modelUserMessage);

    // -----------------------------------
    // Setup UI for loading
    // -----------------------------------
    setInput("");
    setLoading(true);

    const assistantId = crypto.randomUUID();

    // 3. Add assistant "Analyzing..." placeholder bubble
    addMessage({
      id: assistantId,
      role: "assistant",
      text: "Analyzing...",
      graph: null,
    });

    // -----------------------------------
    // 4. Prepare backend payload (conversation + image metadata)
    // -----------------------------------
    const fileData = {
      parentId: imageStore.parentId,
      imageUrl: imageStore.imageUrl,
      widthKm: imageStore.widthKm,
      heightKm: imageStore.heightKm,
    };

    const conversation = getConvMessages;

    const payload = {
      conversation,
      fileData,
    };

    console.log("🔥 Payload sent to backend:", payload);

    // -----------------------------------
    // 5. Send to backend (runAnalysis)
    // -----------------------------------
    console.log("🚀 Running analysis...", payload);
    await runAnalysis(payload);

    // -----------------------------------
    // 6. Read the updated analysis state
    // -----------------------------------
    const fresh = useAnalysisStore.getState().result;

    updateMessage(assistantId, {
      text: fresh?.answer ?? "No answer received.",
      graph: fresh?.graph ?? null,
    });

    // -----------------------------------
    // 7. Add assistant reply back into conversationStore
    // -----------------------------------
    if (fresh?.answer) {
      addConvMessage({
        role: "assistant",
        content: [
          {
            type: "text",
            text: fresh.answer,
          },
        ],
      });
    }

    setLoading(false);
  }

  return (
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      <div className="text-gray-200 text-lg font-medium">Chat</div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={`rounded-xl p-4 text-sm ${
                msg.role === "user"
                  ? "bg-[#1f2a3d] text-gray-100 ml-auto max-w-[75%]"
                  : "bg-[#1a2333] text-gray-300 mr-auto max-w-[75%]"
              }`}
            >
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>

              {msg.graph && <GraphMessage graph={msg.graph} />}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Box */}
      <div className="flex items-center gap-3 mt-2">
        <input
          className="flex-1 bg-[#1a2333] rounded-xl p-3 text-gray-200 outline-none text-sm"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="bg-[#1a2333] rounded-xl w-10 h-10 flex items-center justify-center hover:bg-[#232f46] transition"
        >
          ▶
        </button>
      </div>
    </div>
  );
}
