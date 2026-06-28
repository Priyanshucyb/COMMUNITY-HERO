"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { MapPin, LayoutDashboard, PlusCircle, User, LogOut, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { currentUser, logout } = useAppStore();
  const pathname = usePathname();
  const router = useRouter();

  if (!currentUser) return null;

  const citizenLinks = [
    { href: "/citizen/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/citizen/report", label: "Report Issue", icon: PlusCircle },
    { href: "/map", label: "Map", icon: MapPin },
    { href: "/citizen/profile", label: "Profile", icon: User },
  ];

  const authorityLinks = [
    { href: "/authority/dashboard", label: "Dashboard", icon: ShieldCheck },
    { href: "/map", label: "Map", icon: MapPin },
  ];

  const links = currentUser.role === "citizen" ? citizenLinks : authorityLinks;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-navy-900)]/8 bg-[var(--color-off-white)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-navy-900)] text-[var(--color-amber-500)] font-display font-bold text-sm">
            CH
          </div>
          <span className="font-display font-semibold text-[var(--color-navy-900)] hidden sm:inline">
            Community Hero
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--color-navy-900)] text-white"
                    : "text-[var(--color-slate-500)] hover:bg-black/5"
                )}
              >
                <Icon size={15} />
                <span className="hidden md:inline">{link.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-[var(--color-slate-500)] hover:bg-black/5 transition-colors ml-1"
          >
            <LogOut size={15} />
            <span className="hidden md:inline">Logout</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
