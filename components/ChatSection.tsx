"use client";

import ReactMarkdown from "react-markdown";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { supabase } from "@/lib/supabaseClient";
import { getSessionId } from "@/lib/sessionId";
import { MessagesSquare } from "lucide-react";
import { prettyLog } from "@/lib/devLogger";
import { runAnalysis } from "@/lib/apiRunAnalysis";

import { useChatStore } from "@/stores/chatStore";
import { useConversationStore } from "@/stores/conversationStore";
import { useHistoryStore } from "@/stores/forHistory/history";
import { useImageStore } from "@/stores/imageStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";

import TypingLoader from "./TypingLoader";
import GraphMessage from "./GraphMessage";

import type { Message } from "@/stores/chatStore";
import type { ChatMessageForModel } from "@/types/grounding/conversation";

export default function ChatSection() {
  const { messages, addMessage, updateMessage, setLoading, reset } =
    useChatStore();

  const addConv = useConversationStore((s) => s.addMessage);
  const addHistory = useHistoryStore((s) => s.addToHistory);

  const [input, setInput] = useState("");
  const [showBanner, setShowBanner] = useState(true);

  // Clear chat on unmount
  useEffect(() => {
    return () => reset();
  }, [reset]);

  async function sendMessage() {
    if (!input.trim()) return;

    const img = useImageStore.getState();
    if (!img.imageUrl) return;

    const sessionId = getSessionId();
    setShowBanner(false);

    /******************************
     * 1. UI — add user message
     ******************************/
    const uiUser: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(uiUser);

    /******************************
     * 2. MODEL — format
     ******************************/
    const modelUser: ChatMessageForModel = {
      role: "user",
      content: [
        { type: "image", image: img.imageUrl! },
        {
          type: "dimensions",
          height: img.heightKm!,
          width: img.widthKm!,
        },
        { type: "text", text: input },
      ],
    };
    addConv(modelUser);
    addHistory(modelUser);

    /******************************
     * 3. DB — store user message
     ******************************/
    await supabase.from("chat_history").insert({
      session_id: sessionId,
      role: "user",
      content: { text: input },
    });

    /******************************
     * 4. Auto-title first message
     ******************************/
    const userMsgs = useHistoryStore
      .getState()
      .history.filter((m) => m.role === "user");

    const beforeCount = userMsgs.length - 1;

    if (beforeCount === 0) {
      const title =
        input.length > 60 ? input.slice(0, 57).trimEnd() + "..." : input;

      await supabase
        .from("chat_sessions")
        .update({ title })
        .eq("id", sessionId);
    }

    /******************************
     * 5. UI — assistant placeholder
     ******************************/
    setInput("");
    setLoading(true);

    const assistantId = crypto.randomUUID();
    addMessage({
      id: assistantId,
      role: "assistant",
      text: "loading",
      graph: null,
    });

    /******************************
     * 6. Create payload for AI
     ******************************/
    const payload = {
      conversation: useHistoryStore.getState().history,
    };
    prettyLog("🔥 PAYLOAD", payload);

    /******************************
     * 7. RUN AI ANALYSIS
     ******************************/
    await runAnalysis(payload);
    const result = useAnalysisStore.getState().result;

    /******************************
     * 8. UI — update assistant
     ******************************/
    updateMessage(assistantId, {
      text: result?.answer ?? "No answer received.",
      graph: result?.graph ?? null,
    });

    /******************************
     * 9. DB — insert assistant
     ******************************/
    if (result?.answer) {
      await supabase.from("chat_history").insert({
        session_id: sessionId,
        role: "assistant",
        content: { text: result.answer },
      });

      addHistory({
        role: "assistant",
        content: [{ type: "text", text: result.answer }],
      });
    }

    setLoading(false);
  }

  return (
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      <div className="text-gray-200 text-lg font-medium flex items-center gap-2">
        <MessagesSquare className="w-5 h-5" />
        Chat
      </div>

      {/* Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-4 rounded-xl border border-white/10 mt-1 text-gray-200"
          >
            Want crop-focused satellite analysis? Try AgriChat.
            <button
              onClick={() => setShowBanner(false)}
              className="ml-3 px-3 py-1 bg-[#1a2333] rounded-lg text-sm"
            >
              Ok
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 mt-2">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl ${
              msg.role === "user"
                ? "bg-[#1f2a3d] ml-auto max-w-[75%]"
                : "bg-[#1a2333] mr-auto max-w-[75%]"
            }`}
          >
            {msg.text === "loading" ? (
              <TypingLoader />
            ) : (
              <div className="prose prose-invert">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            )}

            {msg.graph && <GraphMessage graph={msg.graph} />}
          </motion.div>
        ))}
      </div>

      {/* INPUT */}
      {/* INPUT */}
      <div
        className="
  w-full 
  bg-[#1f2937] 
  rounded-2xl 
  flex items-center 
  px-2 py-2
  border border-black/30
"
      >
        <input
          className="
      flex-1 
      bg-[#1f2937] 
      text-gray-200 
      placeholder-gray-400 
      px-4 py-2
      rounded-xl
      focus:outline-none
    "
          placeholder="Make a query"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="
      bg-[#4F7CFF]
      hover:bg-[#3d6df0]
      p-3 
      rounded-xl
      transition
      flex items-center justify-center
      border border-black/20
      mr-1
    "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="black"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 12h14M12 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
