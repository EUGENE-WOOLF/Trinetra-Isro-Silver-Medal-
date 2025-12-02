"use client";

import { supabase } from "@/lib/supabaseClient";
import { useImageStore } from "@/stores/imageStore";
import { useChatStore } from "@/stores/chatStore";
import { useConversationStore } from "@/stores/conversationStore";
import { useHistoryStore } from "@/stores/forHistory/history";

export async function loadSession(sessionId: string) {
  const setImage = useImageStore.getState().setImage;
  const setChat = useChatStore.getState().setMessages;
  const setConversation = useConversationStore.getState().setMessages;
  const setHistory = useHistoryStore.getState().setHistory;

  // 1. Session metadata
  const { data: session } = await supabase
    .from("chat_sessions")
    .select("*")
    .eq("id", sessionId)
    .single();

  if (!session) return;

  // 2. History (⭐ SAFE default)
  const { data: historyRaw } = await supabase
    .from("chat_history")
    .select("*")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: true });

  const history = historyRaw ?? []; // <- ⭐ FIX: no more TS error

  // 3. Restore Image
  setImage({
    parentId: session.id,
    imageUrl: session.image_url,
    widthKm: session.width_km,
    heightKm: session.height_km,
    filename: session.title,
  });

  // 4. UI Chat Messages
  const chatMessages = history.map((h: any) => ({
    id: crypto.randomUUID(),
    role: h.role,
    text: h.content?.text || "",
    graph: h.content?.graph || null,
  }));
  setChat(chatMessages);

  // 5. Model-format conversation
  const modelMessages = history.map((h: any) => h.content);
  setConversation(modelMessages);

  // 6. History Store (same as conversation)
  setHistory(modelMessages);
}
