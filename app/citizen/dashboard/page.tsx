"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { ComplaintCard } from "@/components/ComplaintCard";
import { FileText, Clock, CheckCircle2, Activity, PlusCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CitizenDashboard() {
  const { currentUser, complaints, upvoteComplaint } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) router.replace("/login");
    else if (currentUser.role !== "citizen") router.replace("/authority/dashboard");
  }, [currentUser, router]);

  if (!currentUser) return null;

  const myComplaints = complaints.filter((c) => c.reportedBy === "user-1");
  const pending = complaints.filter((c) =>
    ["reported", "verified", "assigned"].includes(c.status)
  ).length;
  const inProgress = complaints.filter((c) => c.status === "in_progress").length;
  const resolved = complaints.filter((c) => c.status === "resolved").length;

  const stats = [
    { label: "Total Complaints", value: complaints.length, icon: FileText, color: "var(--color-navy-700)" },
    { label: "Pending", value: pending, icon: Clock, color: "var(--color-amber-500)" },
    { label: "In Progress", value: inProgress, icon: Activity, color: "var(--color-teal-500)" },
    { label: "Resolved", value: resolved, icon: CheckCircle2, color: "var(--color-teal-600)" },
  ];

  const recent = [...complaints]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-7">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[var(--color-navy-900)]">
              Welcome back, {currentUser.name.split(" ")[0]}
            </h1>
            <p className="text-sm text-[var(--color-slate-500)] mt-1">
              Here&apos;s what&apos;s happening in your community.
            </p>
          </div>
          <Link
            href="/citizen/report"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-navy-900)] px-5 py-2.5 text-sm font-semibold text-white hover:scale-[1.02] transition-transform"
          >
            <PlusCircle size={16} /> Report Issue
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.05 }}
              className="rounded-2xl border border-black/5 bg-white p-4"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg mb-3"
                style={{ background: `${stat.color}1a` }}
              >
                <stat.icon size={16} style={{ color: stat.color }} />
              </div>
              <p className="font-display text-2xl font-semibold text-[var(--color-navy-900)] font-data">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--color-slate-500)] mt-0.5">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {myComplaints.length > 0 && (
          <section className="mb-8">
            <h2 className="font-display font-semibold text-[var(--color-navy-900)] mb-3">
              Your Reports
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {myComplaints.map((c) => (
                <ComplaintCard
                  key={c.id}
                  complaint={c}
                  onUpvote={(id) => upvoteComplaint(id, currentUser.id)}
                  hasVoted={c.verifiedBy.includes(currentUser.id)}
                />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="font-display font-semibold text-[var(--color-navy-900)] mb-3">
            Recent Community Activity
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recent.map((c) => (
              <ComplaintCard
                key={c.id}
                complaint={c}
                onUpvote={(id) => upvoteComplaint(id, currentUser.id)}
                hasVoted={c.verifiedBy.includes(currentUser.id)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
