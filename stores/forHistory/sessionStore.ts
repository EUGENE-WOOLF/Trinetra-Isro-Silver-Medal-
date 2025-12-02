"use client";

import { create } from "zustand";

export interface SessionItem {
  id: string; // session id (uuid)
  title: string; // first user query, or "Session on Dec 3"
  createdAt: string; // ISO timestamp
  imageUrl: string | null;
  widthKm: number | null;
  heightKm: number | null;
}

interface SessionState {
  sessions: SessionItem[];

  setSessions: (all: SessionItem[]) => void;
  addSession: (s: SessionItem) => void;

  clearSessions: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  sessions: [],

  setSessions: (all) => set({ sessions: all }),

  addSession: (s) =>
    set((state) => ({
      sessions: [...state.sessions, s],
    })),

  clearSessions: () => set({ sessions: [] }),
}));
