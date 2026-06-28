"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { SeverityBadge, StatusBadge } from "@/components/Badges";
import { DELHI_CENTER } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { AlertOctagon, Clock, MapPinned, TrendingUp } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-[var(--color-slate-500)]">
      Loading map...
    </div>
  ),
});

const SEVERITY_CHART_COLORS: Record<string, string> = {
  high: "#e85d5d",
  medium: "#f5a623",
  low: "#14b8a6",
};

export default function AuthorityDashboard() {
  const { currentUser, complaints } = useAppStore();
  const router = useRouter();
  const [tab, setTab] = useState<"pending" | "all">("pending");

  useEffect(() => {
    if (!currentUser) router.replace("/login");
    else if (currentUser.role !== "authority") router.replace("/citizen/dashboard");
  }, [currentUser, router]);

  const pending = useMemo(
    () => complaints.filter((c) => ["reported", "verified", "assigned"].includes(c.status)),
    [complaints]
  );
  const highPriority = useMemo(
    () => complaints.filter((c) => c.severity === "high" && c.status !== "resolved"),
    [complaints]
  );

  const severityData = useMemo(() => {
    const counts = { high: 0, medium: 0, low: 0 };
    complaints.forEach((c) => counts[c.severity]++);
    return [
      { name: "High", value: counts.high, key: "high" },
      { name: "Medium", value: counts.medium, key: "medium" },
      { name: "Low", value: counts.low, key: "low" },
    ];
  }, [complaints]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    complaints.forEach((c) => {
      map[c.category] = (map[c.category] ?? 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [complaints]);

  if (!currentUser) return null;

  const visibleComplaints = tab === "pending" ? pending : complaints;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8">
        <h1 className="font-display text-2xl font-semibold text-[var(--color-navy-900)] mb-1">
          Authority Dashboard
        </h1>
        <p className="text-sm text-[var(--color-slate-500)] mb-7">
          City-wide overview and prioritized action queue.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Pending Review", value: pending.length, icon: Clock, color: "var(--color-amber-500)" },
            { label: "High Priority", value: highPriority.length, icon: AlertOctagon, color: "var(--color-coral-500)" },
            { label: "Total Complaints", value: complaints.length, icon: MapPinned, color: "var(--color-navy-700)" },
            {
              label: "Resolved",
              value: complaints.filter((c) => c.status === "resolved").length,
              icon: TrendingUp,
              color: "var(--color-teal-500)",
            },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-black/5 bg-white p-4">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg mb-3"
                style={{ background: `${stat.color}1a` }}
              >
                <stat.icon size={16} style={{ color: stat.color }} />
              </div>
              <p className="font-display text-2xl font-semibold text-[var(--color-navy-900)] font-data">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--color-slate-500)] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mb-8">
          <div className="rounded-2xl border border-black/5 bg-white p-5">
            <p className="text-xs font-semibold text-[var(--color-slate-500)] uppercase tracking-wide mb-3">
              By Severity
            </p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={severityData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={65}
                  paddingAngle={3}
                >
                  {severityData.map((entry) => (
                    <Cell key={entry.key} fill={SEVERITY_CHART_COLORS[entry.key]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {severityData.map((s) => (
                <div key={s.key} className="flex items-center gap-1.5 text-xs">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: SEVERITY_CHART_COLORS[s.key] }}
                  />
                  {s.name}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-5 lg:col-span-2">
            <p className="text-xs font-semibold text-[var(--color-slate-500)] uppercase tracking-wide mb-3">
              Complaints by Category
            </p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={categoryData} margin={{ left: -20 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#64748B" }}
                  angle={-15}
                  textAnchor="end"
                  height={50}
                />
                <YAxis tick={{ fontSize: 10, fill: "#64748B" }} />
                <Tooltip />
                <Bar dataKey="value" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-5 mb-8">
          <div className="rounded-2xl overflow-hidden border border-black/5 h-[340px]">
            <LeafletMap complaints={complaints} center={DELHI_CENTER} />
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-5">
            <p className="text-xs font-semibold text-[var(--color-slate-500)] uppercase tracking-wide mb-3">
              High Priority Issues
            </p>
            <div className="space-y-3">
              {highPriority.slice(0, 4).map((c) => (
                <Link
                  key={c.id}
                  href={`/complaint/${c.id}`}
                  className="block rounded-xl border border-black/5 p-3 hover:bg-black/[0.02]"
                >
                  <p className="text-sm font-medium text-[var(--color-navy-900)] line-clamp-1">
                    {c.title}
                  </p>
                  <p className="text-xs text-[var(--color-slate-500)] mt-0.5">{c.address}</p>
                </Link>
              ))}
              {highPriority.length === 0 && (
                <p className="text-sm text-[var(--color-slate-500)]">No high priority issues.</p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-black/5 bg-white overflow-hidden">
          <div className="flex items-center gap-1 p-4 border-b border-black/5">
            <button
              onClick={() => setTab("pending")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                tab === "pending"
                  ? "bg-[var(--color-navy-900)] text-white"
                  : "text-[var(--color-slate-500)]"
              }`}
            >
              Pending ({pending.length})
            </button>
            <button
              onClick={() => setTab("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                tab === "all"
                  ? "bg-[var(--color-navy-900)] text-white"
                  : "text-[var(--color-slate-500)]"
              }`}
            >
              All Reports ({complaints.length})
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-[var(--color-slate-500)] border-b border-black/5">
                  <th className="px-4 py-2.5 font-medium">ID</th>
                  <th className="px-4 py-2.5 font-medium">Title</th>
                  <th className="px-4 py-2.5 font-medium">Category</th>
                  <th className="px-4 py-2.5 font-medium">Severity</th>
                  <th className="px-4 py-2.5 font-medium">Status</th>
                  <th className="px-4 py-2.5 font-medium">Reported</th>
                </tr>
              </thead>
              <tbody>
                {visibleComplaints.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => router.push(`/complaint/${c.id}`)}
                    className="border-b border-black/5 last:border-0 hover:bg-black/[0.02] cursor-pointer"
                  >
                    <td className="px-4 py-3 font-data text-xs text-[var(--color-slate-500)]">{c.id}</td>
                    <td className="px-4 py-3 max-w-[260px] truncate text-[var(--color-navy-900)]">
                      {c.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-slate-500)]">{c.category}</td>
                    <td className="px-4 py-3">
                      <SeverityBadge severity={c.severity} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-slate-500)] font-data">
                      {timeAgo(c.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
