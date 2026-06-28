"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const STEPS = [
  { label: "Category", value: "Pothole" },
  { label: "Severity", value: "High" },
  { label: "Department", value: "Public Works Dept." },
  { label: "Priority", value: "Critical" },
];

export function LiveAnalysisDemo() {
  const [visibleSteps, setVisibleSteps] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleSteps((prev) => {
        if (prev >= STEPS.length) {
          setTimeout(() => setVisibleSteps(0), 1800);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative rounded-3xl glass p-5">
      <div className="rounded-2xl overflow-hidden bg-black/20 aspect-[4/3] relative mb-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1515162305285-678ecbeeb3ae?w=800&q=60)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-amber-400)] animate-pulse" />
          <span className="text-[11px] font-medium text-white">
            Gemini Vision analyzing...
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-1.5 mb-2">
          <Sparkles size={13} className="text-[var(--color-amber-400)]" />
          <span className="text-[11px] font-medium text-[var(--color-slate-300)] uppercase tracking-wide">
            AI-Generated Fields
          </span>
        </div>
        <AnimatePresence mode="wait">
          {STEPS.slice(0, visibleSteps).map((step) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
            >
              <span className="text-xs text-[var(--color-slate-300)]">
                {step.label}
              </span>
              <span className="text-xs font-data font-medium text-white">
                {step.value}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {visibleSteps < STEPS.length && (
          <div className="flex items-center gap-1.5 px-3 py-1">
            <span className="h-1 w-1 rounded-full bg-[var(--color-slate-300)] animate-bounce [animation-delay:-0.3s]" />
            <span className="h-1 w-1 rounded-full bg-[var(--color-slate-300)] animate-bounce [animation-delay:-0.15s]" />
            <span className="h-1 w-1 rounded-full bg-[var(--color-slate-300)] animate-bounce" />
          </div>
        )}
      </div>
    </div>
  );
}
