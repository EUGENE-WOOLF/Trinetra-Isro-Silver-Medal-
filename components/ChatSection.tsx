"use client";

import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChatStore } from "@/stores/chatStore";
import type { Message } from "@/stores/chatStore";

export default function ChatSection() {
  const { messages, addMessage, loading, setLoading, reset } = useChatStore();
  const [input, setInput] = useState("");

  // -----------------------
  // CLEAR CHAT WHEN LEAVING PAGE
  // -----------------------
  useEffect(() => {
    return () => {
      reset(); // clear everything when component unmounts
    };
  }, [reset]);

  // -----------------------
  // SEND MESSAGE HANDLER
  // -----------------------
  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userMsg);

    setInput("");
    setLoading(true);

    const assistantMsg: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      text: "",
    };
    addMessage(assistantMsg);

    try {
      const res = await fetch("/api/generate-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMsg.text }),
      });

      if (!res.ok || !res.body) {
        const errBody = await res.text().catch(() => "");
        console.error("generate-stream failed", res.status, errBody);

        useChatStore.setState((state) => ({
          messages: state.messages.map((m) =>
            m.id === assistantMsg.id
              ? { ...m, text: "⚠️ No response from model" }
              : m
          ),
        }));
        setLoading(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accumulated = "";

      while (!done) {
        const { value, done: streamDone } = await reader.read();
        done = streamDone;
        if (value) {
          const chunk = decoder.decode(value);
          accumulated += chunk;

          useChatStore.setState((state) => ({
            messages: state.messages.map((m) =>
              m.id === assistantMsg.id ? { ...m, text: accumulated } : m
            ),
          }));
        }
      }
    } catch (error) {
      console.error("Streaming error:", error);

      useChatStore.setState((state) => ({
        messages: state.messages.map((m) =>
          m.id === assistantMsg.id
            ? {
                ...m,
                text: "⚠️ Something went wrong streaming the response",
              }
            : m
        ),
      }));
    }

    setLoading(false);
  }

  return (
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      {/* Title */}
      <div className="text-gray-200 text-lg font-medium flex items-center gap-2">
        Chat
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
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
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
