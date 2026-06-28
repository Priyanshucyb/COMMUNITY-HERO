"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { SeverityBadge, StatusBadge } from "@/components/Badges";
import { STATUS_ORDER, STATUS_LABEL, timeAgo } from "@/lib/utils";
import { ArrowUpCircle, MapPin, Building2, AlertTriangle, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ComplaintStatus } from "@/lib/types";

export default function ComplaintDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { currentUser, complaints, upvoteComplaint, advanceStatus } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) router.replace("/login");
  }, [currentUser, router]);

  const complaint = complaints.find((c) => c.id === id);

  if (!currentUser) return null;

  if (!complaint) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-sm text-[var(--color-slate-500)]">Complaint not found.</p>
        </main>
      </div>
    );
  }

  const hasVoted = complaint.verifiedBy.includes(currentUser.id);
  const currentStepIndex = STATUS_ORDER.indexOf(complaint.status);

  const nextStatuses: ComplaintStatus[] = STATUS_ORDER.slice(
    currentStepIndex + 1
  ) as ComplaintStatus[];

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 py-8">
        <div className="rounded-2xl overflow-hidden border border-black/5 bg-white">
          <div className="relative aspect-video bg-black/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={complaint.imageUrl}
              alt={complaint.category}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6">
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <SeverityBadge severity={complaint.severity} />
              <StatusBadge status={complaint.status} />
              <span className="font-data text-xs text-[var(--color-slate-500)]">
                {complaint.id}
              </span>
            </div>

            <h1 className="font-display text-xl font-semibold text-[var(--color-navy-900)] mb-2">
              {complaint.title}
            </h1>
            <p className="text-sm text-[var(--color-slate-500)] leading-relaxed mb-5">
              {complaint.description}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-[var(--color-slate-500)] mt-0.5" />
                <div>
                  <p className="text-[11px] text-[var(--color-slate-500)]">Location</p>
                  <p className="text-sm text-[var(--color-navy-900)]">{complaint.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Building2 size={15} className="text-[var(--color-slate-500)] mt-0.5" />
                <div>
                  <p className="text-[11px] text-[var(--color-slate-500)]">Department</p>
                  <p className="text-sm text-[var(--color-navy-900)]">{complaint.department}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-[var(--color-slate-500)] mt-0.5" />
                <div>
                  <p className="text-[11px] text-[var(--color-slate-500)]">Priority</p>
                  <p className="text-sm text-[var(--color-navy-900)]">{complaint.priority}</p>
                </div>
              </div>
              <div>
                <p className="text-[11px] text-[var(--color-slate-500)]">Reported by</p>
                <p className="text-sm text-[var(--color-navy-900)]">
                  {complaint.reportedByName} · {timeAgo(complaint.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-[var(--color-off-white)] px-4 py-3 mb-6">
              <div>
                <p className="text-sm font-medium text-[var(--color-navy-900)]">
                  Community Verification
                </p>
                <p className="text-xs text-[var(--color-slate-500)]">
                  {complaint.upvotes} neighbors confirmed this is real
                </p>
              </div>
              <button
                onClick={() => upvoteComplaint(complaint.id, currentUser.id)}
                disabled={hasVoted}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  hasVoted
                    ? "bg-[var(--color-teal-100)] text-[var(--color-teal-600)]"
                    : "bg-[var(--color-navy-900)] text-white hover:scale-[1.02] transition-transform"
                )}
              >
                <ArrowUpCircle size={15} />
                {hasVoted ? "Confirmed" : "Confirm Issue"}
              </button>
            </div>

            {/* Timeline */}
            <div>
              <p className="text-xs font-semibold text-[var(--color-slate-500)] uppercase tracking-wide mb-4">
                Tracking Timeline
              </p>
              <div className="relative pl-1">
                {STATUS_ORDER.map((status, idx) => {
                  const entry = complaint.statusHistory.find((h) => h.status === status);
                  const reached = idx <= currentStepIndex;
                  return (
                    <div key={status} className="relative flex gap-3 pb-6 last:pb-0">
                      {idx < STATUS_ORDER.length - 1 && (
                        <div
                          className={cn(
                            "absolute left-[9px] top-5 w-0.5 h-full",
                            reached ? "bg-[var(--color-teal-500)]" : "bg-black/10"
                          )}
                        />
                      )}
                      <div
                        className={cn(
                          "relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          reached
                            ? "bg-[var(--color-teal-500)] text-white"
                            : "bg-black/5 text-transparent"
                        )}
                      >
                        {reached && <Check size={12} />}
                      </div>
                      <div className="flex-1 -mt-0.5">
                        <p
                          className={cn(
                            "text-sm font-medium",
                            reached
                              ? "text-[var(--color-navy-900)]"
                              : "text-[var(--color-slate-500)]"
                          )}
                        >
                          {STATUS_LABEL[status]}
                        </p>
                        {entry && (
                          <p className="text-xs text-[var(--color-slate-500)] font-data">
                            {timeAgo(entry.timestamp)}
                            {entry.note ? ` — ${entry.note}` : ""}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {currentUser.role === "authority" && nextStatuses.length > 0 && (
              <div className="mt-6 pt-6 border-t border-black/5">
                <p className="text-xs font-semibold text-[var(--color-slate-500)] uppercase tracking-wide mb-3">
                  Authority Actions
                </p>
                <div className="flex gap-2 flex-wrap">
                  {nextStatuses.slice(0, 1).map((status) => (
                    <button
                      key={status}
                      onClick={() => advanceStatus(complaint.id, status)}
                      className="rounded-full bg-[var(--color-navy-900)] px-4 py-2 text-sm font-semibold text-white hover:scale-[1.02] transition-transform"
                    >
                      Mark as {STATUS_LABEL[status]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
