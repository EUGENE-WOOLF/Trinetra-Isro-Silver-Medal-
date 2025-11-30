"use client";

import { create } from "zustand";

export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

interface ChatState {
  messages: Message[];
  loading: boolean;

  addMessage: (msg: Message) => void;
  setLoading: (v: boolean) => void;
  reset: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  loading: false,

  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

  setLoading: (v) => set({ loading: v }),

  reset: () => set({ messages: [], loading: false }),
}));
