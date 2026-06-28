"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Complaint,
  ComplaintStatus,
  Role,
  UserProfile,
} from "./types";
import { MOCK_COMPLAINTS } from "./mock-data";

interface AppState {
  // auth
  currentUser: UserProfile | null;
  login: (name: string, role: Role) => void;
  logout: () => void;

  // complaints
  complaints: Complaint[];
  addComplaint: (complaint: Complaint) => void;
  upvoteComplaint: (id: string, voterId: string) => void;
  advanceStatus: (id: string, status: ComplaintStatus, note?: string) => void;
}

const POINTS_FOR_REPORT = 25;
const POINTS_FOR_VERIFY = 5;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,

      login: (name, role) =>
        set({
          currentUser: {
            id: "user-1",
            name,
            role,
            points: role === "citizen" ? 25 : 0,
            reportsCount: role === "citizen" ? 1 : 0,
            resolvedCount: 0,
            verifiedCount: 0,
            badges: role === "citizen" ? ["First Report"] : [],
            avatarColor: "var(--color-teal-500)",
          },
        }),

      logout: () => set({ currentUser: null }),

      complaints: MOCK_COMPLAINTS,

      addComplaint: (complaint) => {
        set((state) => ({
          complaints: [complaint, ...state.complaints],
          currentUser: state.currentUser
            ? {
                ...state.currentUser,
                points: state.currentUser.points + POINTS_FOR_REPORT,
                reportsCount: state.currentUser.reportsCount + 1,
              }
            : state.currentUser,
        }));
      },

      upvoteComplaint: (id, voterId) => {
        const { complaints, currentUser } = get();
        const target = complaints.find((c) => c.id === id);
        if (!target || target.verifiedBy.includes(voterId)) return;

        set((state) => ({
          complaints: state.complaints.map((c) =>
            c.id === id
              ? {
                  ...c,
                  upvotes: c.upvotes + 1,
                  verifiedBy: [...c.verifiedBy, voterId],
                  status:
                    c.status === "reported" && c.upvotes + 1 >= 3
                      ? "verified"
                      : c.status,
                  statusHistory:
                    c.status === "reported" && c.upvotes + 1 >= 3
                      ? [
                          ...c.statusHistory,
                          {
                            status: "verified" as ComplaintStatus,
                            timestamp: new Date().toISOString(),
                            note: "Verified by community consensus",
                          },
                        ]
                      : c.statusHistory,
                }
              : c
          ),
          currentUser: currentUser
            ? {
                ...currentUser,
                points: currentUser.points + POINTS_FOR_VERIFY,
                verifiedCount: currentUser.verifiedCount + 1,
              }
            : currentUser,
        }));
      },

      advanceStatus: (id, status, note) => {
        set((state) => ({
          complaints: state.complaints.map((c) =>
            c.id === id
              ? {
                  ...c,
                  status,
                  statusHistory: [
                    ...c.statusHistory,
                    { status, timestamp: new Date().toISOString(), note },
                  ],
                }
              : c
          ),
        }));
      },
    }),
    {
      name: "community-hero-store",
    }
  )
);
