"use client";

import ReactMarkdown from "react-markdown";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useChatStore } from "@/stores/chatStore";
import { useConversationStore } from "@/stores/conversationStore";
import { useHistoryStore } from "@/stores/forHistory/history";
import { useImageStore } from "@/stores/imageStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";

import { runAnalysis } from "@/lib/apiRunAnalysis";
import GraphMessage from "./GraphMessage";

import type { Message } from "@/stores/chatStore";
import type { ChatMessageForModel } from "@/types/grounding/conversation";

export default function ChatSectionAgriChat() {
  const { messages, addMessage, updateMessage, setLoading, reset } =
    useChatStore();

  const addConvMessage = useConversationStore((s) => s.addMessage);
  const addToHistory = useHistoryStore((s) => s.addToHistory);

  const [input, setInput] = useState("");

  useEffect(() => {
    return () => reset();
  }, [reset]);

  async function sendMessage() {
    if (!input.trim()) return;

    const imageStore = useImageStore.getState();
    if (!imageStore.imageUrl) return;

    // UI
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userMsg);

    // MODEL
    const modelUserMessage: ChatMessageForModel = {
      role: "user",
      content: [
        { type: "image", image: imageStore.imageUrl! },
        {
          type: "dimensions",
          height: imageStore.heightKm!,
          width: imageStore.widthKm!,
        },
        { type: "text", text: input },
      ],
    };

    addConvMessage(modelUserMessage);
    addToHistory(modelUserMessage);

    setInput("");
    setLoading(true);

    const assistantId = crypto.randomUUID();
    addMessage({
      id: assistantId,
      role: "assistant",
      text: "Analyzing...",
      graph: null,
    });

    const payload = {
      conversation: useHistoryStore.getState().history,
    };

    await runAnalysis(payload);

    const fresh = useAnalysisStore.getState().result;

    updateMessage(assistantId, {
      text: fresh?.answer ?? "No answer received.",
      graph: fresh?.graph ?? null,
    });

    if (fresh?.answer) {
      addToHistory({
        role: "assistant",
        content: [{ type: "text", text: fresh.answer }],
      });
    }

    setLoading(false);
  }

  return (
    <div
      className="
        flex-1 bg-[#0e2518] rounded-2xl p-6 
        flex flex-col gap-4 overflow-hidden 
        border border-green-900/40 shadow-lg
      "
    >
      <div className="text-green-200 text-lg font-medium">Agrichat</div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={`
                rounded-xl p-4 text-sm border
                ${
                  msg.role === "user"
                    ? "bg-[#1b3a28] text-green-100 ml-auto max-w-[75%] border-green-800/40"
                    : "bg-[#162f22] text-green-200 mr-auto max-w-[75%] border-green-900/40"
                }
              `}
            >
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>

              {msg.graph && <GraphMessage graph={msg.graph} />}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 mt-2">
        <input
          className="
            flex-1 bg-[#142a1d] rounded-xl p-3 
            text-green-200 border border-green-900/40 
            outline-none text-sm
          "
          placeholder="Ask about vegetation, soil, erosion..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="
            bg-[#1b3a28] rounded-xl w-10 h-10 flex items-center 
            justify-center hover:bg-[#22412f] transition 
            border border-green-900/40 text-green-200
          "
        >
          ▶
        </button>
      </div>
    </div>
  );
}
