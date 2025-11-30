"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChatStore } from "@/stores/chatStore";
import { model } from "@/app/lib/gemini";
import type { Message } from "@/stores/chatStore";

export default function ChatSection() {
  const { messages, addMessage, loading, setLoading } = useChatStore();
  const [input, setInput] = useState("");

  // -----------------------
  // SEND MESSAGE HANDLER
  // -----------------------
  async function sendMessage() {
    if (!input.trim()) return;

    // user message
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userMsg);

    setInput("");
    setLoading(true);

    // assistant message placeholder (stream will fill it)
    const assistantMsg: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      text: "",
    };
    addMessage(assistantMsg);

    try {
      // -----------------------
      // GEMINI STREAMING API
      // -----------------------
      const stream = await model.generateContentStream({
        contents: [{ role: "user", parts: [{ text: userMsg.text }] }],
      });

      for await (const chunk of stream.stream) {
        const text = chunk.text();

        useChatStore.setState((state) => {
          const updated = state.messages.map((m) =>
            m.id === assistantMsg.id ? { ...m, text } : m
          );
          return { messages: updated };
        });
      }
    } catch (error) {
      console.error("Gemini streaming error:", error);
    }

    setLoading(false);
  }

  // -----------------------
  // RENDER UI
  // -----------------------
  return (
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      {/* Title */}
      <div className="text-gray-200 text-lg font-medium flex items-center gap-2">
        <span className="text-xl">💬</span> Chat
      </div>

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
              {msg.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#1a2333] p-4 rounded-xl w-20 text-gray-400 text-sm"
          >
            <div className="flex gap-1">
              <span className="animate-bounce">.</span>
              <span className="animate-bounce delay-150">.</span>
              <span className="animate-bounce delay-300">.</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 mt-2">
        <input
          className="flex-1 bg-[#1a2333] rounded-xl p-3 text-gray-200 outline-none text-sm"
          placeholder="Make a query"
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
