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

export default function ChatSection() {
  const { messages, addMessage, updateMessage, setLoading, reset } =
    useChatStore();

  const addConvMessage = useConversationStore((s) => s.addMessage);
  const addToHistory = useHistoryStore((s) => s.addToHistory);

  const [input, setInput] = useState("");
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    return () => reset();
  }, [reset]);

  async function sendMessage() {
    if (!input.trim()) return;

    const imageStore = useImageStore.getState();
    if (!imageStore.imageUrl) return;

    setShowBanner(false);

    const sessionId = getSessionId();

    /************************************
     * 1. UI — add user message
     ************************************/
    const userUI: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: input,
    };
    addMessage(userUI);

    /************************************
     * 2. MODEL format version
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
     * STEP 8 — auto-title first user query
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
     * 4. UI assistant placeholder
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
     * 5. MODEL — create payload
     ************************************/
    const payload = {
      conversation: useHistoryStore.getState().history,
    };

    prettyLog("🔥 Sending Payload", payload);

    /************************************
     * 6. CALL AI MODEL
     ************************************/
    await runAnalysis(payload);

    const result = useAnalysisStore.getState().result;

    /************************************
     * 7. UI update assistant
     ************************************/
    updateMessage(assistantId, {
      text: result?.answer ?? "No answer received.",
      graph: result?.graph ?? null,
    });

    /************************************
     * 8. DB — insert assistant message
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
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      <div className="text-gray-200 text-lg font-medium">Chat</div>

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
            {msg.text === "_loading_" ? (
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
      <div className="flex items-center gap-3">
        <input
          className="flex-1 bg-[#1a2333] p-3 rounded-xl text-gray-200"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button onClick={sendMessage} className="bg-[#1a2333] p-3 rounded-xl">
          ▶
        </button>
      </div>
    </div>
  );
}
