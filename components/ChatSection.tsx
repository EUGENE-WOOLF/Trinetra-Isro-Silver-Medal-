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
import TypingLoader from "./TypingLoader";

import type { Message } from "@/stores/chatStore";
import type { ChatMessageForModel } from "@/types/grounding/conversation";

export default function ChatSection() {
  const { messages, addMessage, updateMessage, setLoading, reset } =
    useChatStore();

  const addConvMessage = useConversationStore((s) => s.addMessage);

  const [input, setInput] = useState("");

  // ⭐ Banner: visible only at start
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    return () => reset();
  }, [reset]);

  async function sendMessage() {
    if (!input.trim()) return;

    // ⭐ Auto-hide banner on first message
    setShowBanner(false);

    const imageStore = useImageStore.getState();

    if (!imageStore.imageUrl) {
      console.warn("No image uploaded yet.");
      return;
    }

    // Add user message
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userMsg);

    // Model-format message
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

    setInput("");
    setLoading(true);

    const assistantId = crypto.randomUUID();

    // Temporary loader message
    addMessage({
      id: assistantId,
      role: "assistant",
      text: "_loading_",
      graph: null,
    });

    const payload = {
      conversation: useConversationStore.getState().messages,
    };

    prettyLog("🔥 Payload Sent to Backend", payload);

    await runAnalysis(payload);

    const fresh = useAnalysisStore.getState().result;

    // Update assistant response
    updateMessage(assistantId, {
      text: fresh?.answer ?? "No answer received.",
      graph: fresh?.graph ?? null,
    });

    if (fresh?.answer) {
      addConvMessage({
        role: "assistant",
        content: [{ type: "text", text: fresh.answer }],
      });
    }

    setLoading(false);
  }

  return (
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      <div className="text-gray-200 text-lg font-medium">Chat</div>

      {/* ⭐ YES / NO BANNER */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="
              w-full p-4 rounded-xl 
              bg-gradient-to-r from-green-600/20 to-blue-600/20 
              border border-white/10
              text-gray-200 text-sm
              flex items-center justify-between
              mt-1
            "
          >
            <span className="opacity-90">
              Working on agriculture or vegetation insights? Switch to AgriChat
              for a crop & soil–optimized analysis experience.
            </span>

            <div className="flex items-center gap-2">
              {/* NO → hide banner */}
              <button
                onClick={() => setShowBanner(false)}
                className="
                  px-3 py-1 rounded-lg text-sm 
                  bg-[#1a2333] border border-white/10
                  hover:bg-[#232f46] 
                  transition
                "
              >
                Ok
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CHAT MESSAGES */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 mt-2">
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
              {/* TEXT OR LOADER */}
              {msg.text === "_loading_" ? (
                <TypingLoader />
              ) : (
                <div className="prose prose-invert max-w-none">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              )}

              {msg.graph && <GraphMessage graph={msg.graph} />}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* INPUT */}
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
