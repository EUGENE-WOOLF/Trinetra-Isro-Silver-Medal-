"use client";

import ReactMarkdown from "react-markdown";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { prettyLog } from "@/lib/devLogger";
import { supabase } from "@/lib/supabaseClient";
import { getSessionId } from "@/lib/sessionId";

import { useChatStore } from "@/stores/chatStore";
import { useConversationStore } from "@/stores/conversationStore";
import { useHistoryStore } from "@/stores/forHistory/history";
import { useImageStore } from "@/stores/imageStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";

import GraphMessage from "./GraphMessage";
import TypingLoader from "./TypingLoader";

import { runAnalysis } from "@/lib/apiRunAnalysis";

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

    const sessionId = getSessionId();

    /************************************
     * 1. UI — user message
     ************************************/
    const userUI: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userUI);

    /************************************
     * 2. MODEL format
     ************************************/
    const modelUser: ChatMessageForModel = {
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

    addConvMessage(modelUser);
    addToHistory(modelUser);

    /************************************
     * 3. DB — insert user message
     ************************************/
    await supabase.from("chat_history").insert({
      session_id: sessionId,
      role: "user",
      content: { text: input },
    });

    /************************************
     * 4. Auto-title first user query
     ************************************/
    const userMsgs = useHistoryStore
      .getState()
      .history.filter((m) => m.role === "user");

    const userCountBefore = userMsgs.length - 1;

    if (userCountBefore === 0) {
      const title =
        input.length > 60 ? input.slice(0, 57).trimEnd() + "..." : input;

      await supabase
        .from("chat_sessions")
        .update({ title })
        .eq("id", sessionId);
    }

    /************************************
     * 5. UI — assistant placeholder
     ************************************/
    setInput("");
    setLoading(true);

    const assistantId = crypto.randomUUID();

    addMessage({
      id: assistantId,
      role: "assistant",
      text: "_loading_",
      graph: null,
    });

    /************************************
     * 6. Build payload for model
     ************************************/
    const payload = {
      conversation: useHistoryStore.getState().history,
    };

    prettyLog("🌾 AGRICHAT PAYLOAD", payload);

    /************************************
     * 7. RUN AI INFERENCE
     ************************************/
    await runAnalysis(payload);
    const result = useAnalysisStore.getState().result;

    /************************************
     * 8. Update assistant UI
     ************************************/
    updateMessage(assistantId, {
      text: result?.answer ?? "No answer received.",
      graph: result?.graph ?? null,
    });

    /************************************
     * 9. DB — save assistant reply
     ************************************/
    if (result?.answer) {
      await supabase.from("chat_history").insert({
        session_id: sessionId,
        role: "assistant",
        content: { text: result.answer },
      });

      addToHistory({
        role: "assistant",
        content: [{ type: "text", text: result.answer }],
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
      <div className="text-green-200 text-lg font-medium">
        AgriChat — Vegetation & Soil Intelligence
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mt-2">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={`
                p-4 rounded-xl border
                ${
                  msg.role === "user"
                    ? "bg-[#1b3a28] text-green-100 ml-auto max-w-[75%] border-green-800/40"
                    : "bg-[#162f22] text-green-200 mr-auto max-w-[75%] border-green-900/40"
                }
              `}
            >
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
      <div className="flex items-center gap-3 mt-3">
        <input
          className="
            flex-1 bg-[#142a1d] rounded-xl p-3 
            text-green-200 border border-green-900/40 
            outline-none text-sm
          "
          placeholder="Ask about crops, soil, vegetation..."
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
