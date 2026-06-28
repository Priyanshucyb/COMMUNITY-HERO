"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { analyzeComplaintImage } from "@/lib/ai";
import { AIAnalysisResult, Complaint } from "@/lib/types";
import { DELHI_CENTER } from "@/lib/mock-data";
import {
  Camera,
  Upload,
  MapPin,
  Sparkles,
  Loader2,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { SeverityBadge } from "@/components/Badges";
import { cn } from "@/lib/utils";

type Stage = "upload" | "analyzing" | "review" | "submitted";

export default function ReportIssuePage() {
  const { currentUser, addComplaint } = useAppStore();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [stage, setStage] = useState<Stage>("upload");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [revealedFields, setRevealedFields] = useState(0);
  const [address, setAddress] = useState("Connaught Place, Delhi");
  const [coords] = useState<[number, number]>([
    DELHI_CENTER[0] + (Math.random() - 0.5) * 0.05,
    DELHI_CENTER[1] + (Math.random() - 0.5) * 0.05,
  ]);

  useEffect(() => {
    if (!currentUser) router.replace("/login");
  }, [currentUser, router]);

  const fieldOrder: { key: keyof AIAnalysisResult; label: string }[] = [
    { key: "category", label: "Category" },
    { key: "title", label: "Title" },
    { key: "description", label: "Description" },
    { key: "severity", label: "Severity" },
    { key: "department", label: "Department" },
    { key: "priority", label: "Priority" },
  ];

  async function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);
      setStage("analyzing");
      setRevealedFields(0);

      const result = await analyzeComplaintImage(dataUrl);
      setAnalysis(result);

      // Reveal fields one by one for the "AI thinking" effect
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setRevealedFields(i);
        if (i >= fieldOrder.length) {
          clearInterval(interval);
          setTimeout(() => setStage("review"), 300);
        }
      }, 450);
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit() {
    if (!analysis || !currentUser) return;

    const newComplaint: Complaint = {
      id: `CH-${Math.floor(1000 + Math.random() * 9000)}`,
      title: analysis.title,
      description: analysis.description,
      category: analysis.category,
      severity: analysis.severity,
      status: "reported",
      department: analysis.department,
      priority: analysis.priority,
      imageUrl: imagePreview!,
      lat: coords[0],
      lng: coords[1],
      address,
      reportedBy: "user-1",
      reportedByName: currentUser.name,
      createdAt: new Date().toISOString(),
      upvotes: 0,
      verifiedBy: [],
      statusHistory: [{ status: "reported", timestamp: new Date().toISOString() }],
    };

    addComplaint(newComplaint);
    setStage("submitted");
  }

  if (!currentUser) return null;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 py-8">
        <h1 className="font-display text-2xl font-semibold text-[var(--color-navy-900)] mb-1">
          Report an Issue
        </h1>
        <p className="text-sm text-[var(--color-slate-500)] mb-7">
          Upload a photo — AI fills in the rest.
        </p>

        {stage === "upload" && (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer rounded-3xl border-2 border-dashed border-[var(--color-navy-700)]/20 bg-white p-12 text-center hover:border-[var(--color-amber-500)] hover:bg-[var(--color-amber-100)]/30 transition-colors"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <div className="flex justify-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-teal-100)]">
                <Camera size={20} className="text-[var(--color-teal-600)]" />
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-amber-100)]">
                <Upload size={20} className="text-[#a4670f]" />
              </div>
            </div>
            <p className="font-display font-semibold text-[var(--color-navy-900)]">
              Take a photo or upload an image
            </p>
            <p className="text-sm text-[var(--color-slate-500)] mt-1">
              JPG or PNG. AI will detect the issue automatically.
            </p>
          </div>
        )}

        {(stage === "analyzing" || stage === "review") && imagePreview && (
          <div className="space-y-5">
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Uploaded issue"
                className="h-full w-full object-cover"
              />
              {stage === "analyzing" && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="flex items-center gap-2 rounded-full bg-black/40 px-4 py-2">
                    <Loader2 size={15} className="text-[var(--color-amber-400)] animate-spin" />
                    <span className="text-sm font-medium text-white">
                      Gemini Vision analyzing image...
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-5">
              <div className="flex items-center gap-1.5 mb-4">
                <Sparkles size={14} className="text-[var(--color-amber-500)]" />
                <span className="text-xs font-semibold text-[var(--color-slate-500)] uppercase tracking-wide">
                  AI Analysis
                </span>
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {analysis &&
                    fieldOrder.slice(0, revealedFields).map((field) => (
                      <motion.div
                        key={field.key}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-[11px] font-medium text-[var(--color-slate-500)] mb-1">
                          {field.label}
                        </p>
                        {field.key === "severity" ? (
                          <SeverityBadge severity={analysis.severity} />
                        ) : (
                          <p
                            className={cn(
                              "text-sm text-[var(--color-navy-900)]",
                              field.key === "title" && "font-display font-semibold",
                              field.key === "category" && "font-data"
                            )}
                          >
                            {analysis[field.key]}
                          </p>
                        )}
                      </motion.div>
                    ))}
                </AnimatePresence>
              </div>
            </div>

            {stage === "review" && (
              <>
                <div className="rounded-2xl border border-black/5 bg-white p-5">
                  <p className="text-[11px] font-medium text-[var(--color-slate-500)] mb-2 flex items-center gap-1.5">
                    <MapPin size={12} /> Location
                  </p>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-[var(--color-amber-500)]"
                  />
                  <p className="text-[11px] text-[var(--color-slate-500)] mt-1.5 font-data">
                    {coords[0].toFixed(4)}, {coords[1].toFixed(4)}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setStage("upload");
                      setImagePreview(null);
                      setAnalysis(null);
                    }}
                    className="flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2.5 text-sm font-medium text-[var(--color-slate-500)] hover:bg-black/5"
                  >
                    <RefreshCw size={14} /> Retake
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 rounded-full bg-[var(--color-navy-900)] py-2.5 text-sm font-semibold text-white hover:scale-[1.01] transition-transform"
                  >
                    Submit Complaint
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {stage === "submitted" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-black/5 bg-white p-10 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-teal-100)]">
                <CheckCircle2 size={28} className="text-[var(--color-teal-600)]" />
              </div>
            </div>
            <h2 className="font-display text-xl font-semibold text-[var(--color-navy-900)]">
              Complaint submitted!
            </h2>
            <p className="text-sm text-[var(--color-slate-500)] mt-2">
              You earned <span className="font-semibold text-[var(--color-amber-500)]">+25 points</span>.
              Your neighbors will now help verify this issue.
            </p>
            <div className="mt-6 flex gap-3 justify-center">
              <button
                onClick={() => router.push("/map")}
                className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium hover:bg-black/5"
              >
                View on Map
              </button>
              <button
                onClick={() => router.push("/citizen/dashboard")}
                className="rounded-full bg-[var(--color-navy-900)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Back to Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
