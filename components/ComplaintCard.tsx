"use client";

import Link from "next/link";
import Image from "next/image";
import { Complaint } from "@/lib/types";
import { SeverityBadge, StatusBadge } from "./Badges";
import { cn, timeAgo } from "@/lib/utils";
import { ArrowUpCircle, MapPin, Flame } from "lucide-react";
import { motion } from "framer-motion";

export function ComplaintCard({
  complaint,
  onUpvote,
  hasVoted,
}: {
  complaint: Complaint;
  onUpvote?: (id: string) => void;
  hasVoted?: boolean;
}) {
  const severityClass =
    complaint.severity === "high"
      ? "severity-high"
      : complaint.severity === "medium"
      ? "severity-medium"
      : "severity-low";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "severity-bar group relative overflow-hidden rounded-2xl border border-black/5 bg-white pl-5 pr-4 py-4 shadow-sm hover:shadow-md transition-shadow",
        severityClass
      )}
    >
      <div className="flex gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
          <Image
            src={complaint.imageUrl}
            alt={complaint.category}
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            <SeverityBadge severity={complaint.severity} />
            <StatusBadge status={complaint.status} />
            {complaint.isHotspot && (
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-600">
                <Flame size={11} /> Hotspot
              </span>
            )}
          </div>

          <Link href={`/complaint/${complaint.id}`}>
            <h3 className="font-display font-semibold text-sm text-[var(--color-navy-900)] leading-snug hover:underline line-clamp-2">
              {complaint.title}
            </h3>
          </Link>

          <div className="mt-1.5 flex items-center gap-3 text-xs text-[var(--color-slate-500)]">
            <span className="flex items-center gap-1">
              <MapPin size={12} /> {complaint.address}
            </span>
            <span className="font-data">{timeAgo(complaint.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-3">
        <span className="font-data text-[11px] text-[var(--color-slate-500)]">
          {complaint.id}
        </span>
        {onUpvote && (
          <button
            onClick={() => onUpvote(complaint.id)}
            disabled={hasVoted}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
              hasVoted
                ? "bg-[var(--color-teal-100)] text-[var(--color-teal-600)]"
                : "bg-slate-50 text-[var(--color-slate-500)] hover:bg-[var(--color-teal-100)] hover:text-[var(--color-teal-600)]"
            )}
          >
            <ArrowUpCircle size={14} />
            {complaint.upvotes} {hasVoted ? "Confirmed" : "Confirm"}
          </button>
        )}
      </div>
    </motion.div>
  );
}
