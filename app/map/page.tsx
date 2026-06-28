"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { DELHI_CENTER } from "@/lib/mock-data";
import { Severity, ComplaintStatus } from "@/lib/types";
import { STATUS_LABEL } from "@/lib/utils";
import { Flame } from "lucide-react";
import { detectHotspots } from "@/lib/predictive";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-[var(--color-slate-500)]">
      Loading map...
    </div>
  ),
});

export default function MapPage() {
  const { currentUser, complaints } = useAppStore();
  const router = useRouter();
  const [severityFilter, setSeverityFilter] = useState<Severity | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus | "all">("all");

  useEffect(() => {
    if (!currentUser) router.replace("/login");
  }, [currentUser, router]);

  const filtered = useMemo(
    () =>
      complaints.filter(
        (c) =>
          (severityFilter === "all" || c.severity === severityFilter) &&
          (statusFilter === "all" || c.status === statusFilter)
      ),
    [complaints, severityFilter, statusFilter]
  );

  const hotspots = useMemo(() => detectHotspots(complaints), [complaints]);

  if (!currentUser) return null;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 flex flex-col">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <h1 className="font-display text-xl font-semibold text-[var(--color-navy-900)]">
            Live Issue Map
          </h1>
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as Severity | "all")}
              className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium outline-none"
            >
              <option value="all">All Severity</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ComplaintStatus | "all")}
              className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium outline-none"
            >
              <option value="all">All Status</option>
              {Object.entries(STATUS_LABEL).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hotspots.length > 0 && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-orange-50 border border-orange-100 px-4 py-2.5 text-sm text-orange-700">
            <Flame size={15} />
            <span>
              <strong>{hotspots.length} predictive hotspot{hotspots.length > 1 ? "s" : ""}</strong>{" "}
              detected — recurring issues in the same area suggest underlying infrastructure problems.
            </span>
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_280px] gap-4 flex-1">
          <div className="rounded-2xl overflow-hidden border border-black/5 h-[60vh] lg:h-[70vh]">
            <LeafletMap complaints={filtered} center={DELHI_CENTER} />
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <p className="text-xs font-semibold text-[var(--color-slate-500)] mb-3 uppercase tracking-wide">
                Legend
              </p>
              {[
                { label: "High Severity", color: "var(--color-coral-500)" },
                { label: "Medium Severity", color: "var(--color-amber-500)" },
                { label: "Low Severity", color: "var(--color-teal-500)" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 mb-2 last:mb-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: item.color }}
                  />
                  <span className="text-xs text-[var(--color-navy-900)]">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-4">
              <p className="text-xs font-semibold text-[var(--color-slate-500)] mb-1 uppercase tracking-wide">
                Showing
              </p>
              <p className="font-display text-2xl font-semibold text-[var(--color-navy-900)] font-data">
                {filtered.length}
              </p>
              <p className="text-xs text-[var(--color-slate-500)]">issues on map</p>
            </div>

            {hotspots.length > 0 && (
              <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
                <p className="text-xs font-semibold text-orange-700 mb-2 uppercase tracking-wide flex items-center gap-1.5">
                  <Flame size={12} /> Hotspots
                </p>
                <div className="space-y-2">
                  {hotspots.map((h) => (
                    <div key={h.address + h.category} className="text-xs text-orange-700">
                      <span className="font-semibold">{h.category}</span> · {h.address} ({h.count})
                    </div>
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
