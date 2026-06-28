"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { LEADERBOARD } from "@/lib/mock-data";
import { Award, FileText, ShieldCheck, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const BADGE_ICONS: Record<string, string> = {
  "First Report": "🎯",
  "Community Guardian": "🛡️",
  "Top Reporter": "🏆",
};

export default function ProfilePage() {
  const { currentUser } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) router.replace("/login");
  }, [currentUser, router]);

  if (!currentUser) return null;

  const allLeaders = [
    ...LEADERBOARD,
    { name: currentUser.name, points: currentUser.points, reports: currentUser.reportsCount },
  ].sort((a, b) => b.points - a.points);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-off-white)]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 py-8">
        <div className="rounded-3xl bg-[var(--color-navy-900)] p-7 mb-6 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[var(--color-amber-500)]/10 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-display font-bold text-white"
              style={{ background: currentUser.avatarColor }}
            >
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-white">
                {currentUser.name}
              </h1>
              <p className="text-sm text-[var(--color-slate-300)] capitalize">
                {currentUser.role} · Community Member
              </p>
            </div>
            <div className="ml-auto text-right">
              <p className="font-display text-3xl font-semibold text-[var(--color-amber-400)] font-data">
                {currentUser.points}
              </p>
              <p className="text-xs text-[var(--color-slate-300)]">points</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: FileText, label: "Reports Filed", value: currentUser.reportsCount },
            { icon: ShieldCheck, label: "Issues Verified", value: currentUser.verifiedCount },
            { icon: Trophy, label: "Resolved", value: currentUser.resolvedCount },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-black/5 bg-white p-4 text-center">
              <stat.icon size={18} className="mx-auto text-[var(--color-teal-500)] mb-2" />
              <p className="font-display text-xl font-semibold text-[var(--color-navy-900)] font-data">
                {stat.value}
              </p>
              <p className="text-[11px] text-[var(--color-slate-500)] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-black/5 bg-white p-5 mb-6">
          <h2 className="font-display font-semibold text-[var(--color-navy-900)] mb-3 flex items-center gap-1.5">
            <Award size={16} className="text-[var(--color-amber-500)]" /> Badges
          </h2>
          {currentUser.badges.length === 0 ? (
            <p className="text-sm text-[var(--color-slate-500)]">
              Report or verify an issue to earn your first badge.
            </p>
          ) : (
            <div className="flex gap-3 flex-wrap">
              {currentUser.badges.map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 rounded-full bg-[var(--color-amber-100)] px-3 py-1.5 text-sm font-medium text-[#a4670f]"
                >
                  <span>{BADGE_ICONS[badge] ?? "⭐"}</span> {badge}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-black/5 bg-white p-5">
          <h2 className="font-display font-semibold text-[var(--color-navy-900)] mb-3 flex items-center gap-1.5">
            <Trophy size={16} className="text-[var(--color-amber-500)]" /> Community Leaderboard
          </h2>
          <div className="space-y-2">
            {allLeaders.map((leader, i) => (
              <div
                key={leader.name}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5",
                  leader.name === currentUser.name
                    ? "bg-[var(--color-teal-100)]"
                    : "hover:bg-black/[0.02]"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="font-data text-sm font-semibold text-[var(--color-slate-500)] w-5">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-[var(--color-navy-900)]">
                    {leader.name}
                    {leader.name === currentUser.name && (
                      <span className="ml-1.5 text-xs text-[var(--color-teal-600)]">(You)</span>
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[var(--color-slate-500)]">
                  <span>{leader.reports} reports</span>
                  <span className="font-data font-semibold text-[var(--color-navy-900)]">
                    {leader.points} pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
