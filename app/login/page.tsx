"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Role } from "@/lib/types";
import { Users, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role>("citizen");
  const login = useAppStore((s) => s.login);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim(), role);
    router.push(role === "citizen" ? "/citizen/dashboard" : "/authority/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-navy-900)] px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--color-teal-500)]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[var(--color-amber-500)]/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md rounded-3xl glass p-8"
      >
        <div className="mb-7 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-amber-500)] text-[var(--color-navy-900)] font-display font-bold">
            CH
          </div>
          <div>
            <h1 className="font-display font-semibold text-white text-lg leading-none">
              Community Hero
            </h1>
            <p className="text-[11px] text-[var(--color-slate-300)] mt-0.5">
              AI-Powered Civic Intelligence
            </p>
          </div>
        </div>

        <h2 className="font-display text-2xl font-semibold text-white mb-1">
          Welcome back
        </h2>
        <p className="text-sm text-[var(--color-slate-300)] mb-6">
          Enter your name and choose how you&apos;ll use the platform.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-xs font-medium text-[var(--color-slate-300)] mb-1.5 block">
              Your name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priyanshu Kumar"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[var(--color-slate-300)]/60 outline-none focus:border-[var(--color-amber-500)] focus:ring-1 focus:ring-[var(--color-amber-500)]"
              autoFocus
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[var(--color-slate-300)] mb-1.5 block">
              I am a
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("citizen")}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl border px-4 py-4 transition-all",
                  role === "citizen"
                    ? "border-[var(--color-amber-500)] bg-[var(--color-amber-500)]/10"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                )}
              >
                <Users
                  size={20}
                  className={
                    role === "citizen"
                      ? "text-[var(--color-amber-500)]"
                      : "text-[var(--color-slate-300)]"
                  }
                />
                <span className="text-sm font-medium text-white">Citizen</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("authority")}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl border px-4 py-4 transition-all",
                  role === "authority"
                    ? "border-[var(--color-amber-500)] bg-[var(--color-amber-500)]/10"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                )}
              >
                <ShieldCheck
                  size={20}
                  className={
                    role === "authority"
                      ? "text-[var(--color-amber-500)]"
                      : "text-[var(--color-slate-300)]"
                  }
                />
                <span className="text-sm font-medium text-white">Authority</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--color-amber-500)] py-3 text-sm font-semibold text-[var(--color-navy-900)] transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            Continue to {role === "citizen" ? "Citizen" : "Authority"} View
          </button>
        </form>

        <p className="mt-5 text-center text-[11px] text-[var(--color-slate-300)]/70">
          Demo mode — no password required, for hackathon evaluation.
        </p>
      </motion.div>
    </div>
  );
}
