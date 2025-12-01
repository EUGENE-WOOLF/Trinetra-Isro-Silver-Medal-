"use client";

import { create } from "zustand";
import type { GraphData } from "@/types/grounding/graphAnalysis";

export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  graph?: GraphData | null;
};

interface ChatState {
  messages: Message[];
  loading: boolean;

  addMessage: (msg: Message) => void;
  updateMessage: (id: string, update: Partial<Message>) => void;
  setLoading: (v: boolean) => void;
  reset: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  loading: false,

  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

  updateMessage: (id, update) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, ...update } : m
      ),
    })),

  setLoading: (v) => set({ loading: v }),

  reset: () => set({ messages: [], loading: false }),
}));
