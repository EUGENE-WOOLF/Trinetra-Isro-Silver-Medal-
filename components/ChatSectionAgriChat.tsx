"use client";

import ReactMarkdown from "react-markdown";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { supabase } from "@/lib/supabaseClient";
import { getSessionId } from "@/lib/sessionId";

import { prettyLog } from "@/lib/devLogger";
import { runAnalysis } from "@/lib/apiRunAnalysis";
import { runAnalysis as runAnalysisAgri } from "@/lib/apiRunAnalysisAgriChat";

import { useChatStore } from "@/stores/chatStore";
import { useConversationStore } from "@/stores/conversationStore";
import { useHistoryStore } from "@/stores/forHistory/history";
import { useImageStore } from "@/stores/imageStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";
import { useDetectionStore } from "@/stores/useDetectionStore";

import TypingLoader from "./TypingLoader";
import GraphMessage from "./GraphMessage";

import type { Message } from "@/stores/chatStore";
import type { ChatMessageForModel } from "@/types/grounding/conversation";
import { MessagesSquare } from "lucide-react";

export default function ChatSectionAgriChat() {
  const { messages, addMessage, updateMessage, setLoading, reset } =
    useChatStore();

  const addConv = useConversationStore((s) => s.addMessage);
  const addHistory = useHistoryStore((s) => s.addToHistory);

  const clearDetections = useDetectionStore((s) => s.clearDetections);
  const mergeDetections = useDetectionStore((s) => s.mergeDetections);

  const [input, setInput] = useState("");

  useEffect(() => {
    return () => reset();
  }, [reset]);

  async function sendMessage() {
    if (!input.trim()) return;

    const img = useImageStore.getState();
    if (!img.imageUrl) return;

    const sessionId = getSessionId();

    /******************************
     * Clear detections before new request
     ******************************/
    clearDetections();

    /******************************
     * 1. UI — Add user message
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
     * 4. Auto-title first chat
     ******************************/
    const userMsgs = useHistoryStore
      .getState()
      .history.filter((m) => m.role === "user");

    if (userMsgs.length === 1) {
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
     * 6. Payload for AI
     ******************************/
    const payload = {
      conversation: useHistoryStore.getState().history,
    };
    prettyLog("🌾 AGRI PAYLOAD", payload);

    /******************************
     * 7. Run model inference
     ******************************/
    await runAnalysisAgri(payload);
    const result = useAnalysisStore.getState().result;

    /******************************
     * 8. UI — update assistant
     ******************************/
    updateMessage(assistantId, {
      text: result?.answer ?? "No answer recieved.",
      graph: result?.graph ?? null,
    });

    /******************************
     * 9. Merge grounding detections  🌱
     ******************************/
    if (result?.groundingData) {
      mergeDetections(result.groundingData);
    }

    /******************************
     * 10. DB — save assistant message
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
    <div
      className="
      flex-1 bg-[#0e2518] rounded-2xl p-6 flex flex-col gap-4 
      overflow-hidden border border-green-900/40 shadow-lg
      "
    >
      <div className="text-gray-200 text-lg font-medium flex items-center gap-2">
        <MessagesSquare className="w-5 h-5" />
        AgriChat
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
              {msg.text === "loading" ? (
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
