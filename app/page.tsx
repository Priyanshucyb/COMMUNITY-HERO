import Link from "next/link";
import { ArrowRight, Camera, Brain, MapPin, TrendingUp, Users, ShieldCheck } from "lucide-react";
import { LiveAnalysisDemo } from "@/components/landing/LiveAnalysisDemo";

export default function Home() {
  return (
    <main className="flex-1 bg-[var(--color-off-white)]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--color-navy-900)] pb-20 pt-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[var(--color-teal-500)]/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-[var(--color-amber-500)]/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-amber-500)] text-[var(--color-navy-900)] font-display font-bold text-sm">
                CH
              </div>
              <span className="font-display font-semibold text-white">
                Community Hero
              </span>
            </div>
            <Link
              href="/login"
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Sign in
            </Link>
          </nav>

          <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[var(--color-amber-400)] mb-5">
                <Brain size={13} /> AI-Powered Civic Intelligence
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-tight">
                Report a problem.
                <br />
                Let AI take it from there.
              </h1>
              <p className="mt-5 text-base text-[var(--color-slate-300)] max-w-md leading-relaxed">
                Snap a photo of a pothole, a leak, or a broken streetlight.
                Our AI identifies the issue, writes the complaint, and routes
                it to the right department — while your neighbors verify it&apos;s
                real and track it to resolution.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-amber-500)] px-5 py-3 text-sm font-semibold text-[var(--color-navy-900)] hover:scale-[1.02] transition-transform"
                >
                  Report an Issue <ArrowRight size={15} />
                </Link>
                <Link
                  href="/map"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <MapPin size={15} /> View Live Map
                </Link>
              </div>
            </div>

            <LiveAnalysisDemo />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { label: "Issues Reported", value: "1,248" },
            { label: "Community Verified", value: "892" },
            { label: "Issues Resolved", value: "634" },
            { label: "Avg. Resolution Time", value: "4.2 days" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-semibold text-[var(--color-navy-900)] font-data">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--color-slate-500)] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How AI Works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="max-w-xl mb-12">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-900)]">
            How the AI does the paperwork
          </h2>
          <p className="mt-3 text-[var(--color-slate-500)]">
            You take one photo. Gemini Vision handles everything a citizen
            would normally have to type out themselves.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: Camera,
              title: "Capture",
              desc: "Take a photo of the issue and tap your current location — that's the entire input.",
              color: "var(--color-teal-500)",
            },
            {
              icon: Brain,
              title: "Analyze",
              desc: "Gemini Vision identifies the category, drafts a professional title and description, and predicts severity and priority.",
              color: "var(--color-amber-500)",
            },
            {
              icon: ShieldCheck,
              title: "Route & Track",
              desc: "The complaint is sent to the right department, surfaced on the live map, and tracked through to resolution.",
              color: "var(--color-coral-500)",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-black/5 bg-white p-6 hover:shadow-md transition-shadow"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl mb-4"
                style={{ background: `${step.color}1a` }}
              >
                <step.icon size={20} style={{ color: step.color }} />
              </div>
              <h3 className="font-display font-semibold text-[var(--color-navy-900)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-slate-500)] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-[var(--color-navy-900)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-xl mb-12">
            <h2 className="font-display text-3xl font-semibold text-white">
              Built for transparency and participation
            </h2>
            <p className="mt-3 text-[var(--color-slate-300)]">
              Every feature exists to close the loop between citizens and
              the departments responsible for fixing things.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Users,
                title: "Community Verification",
                desc: "Nearby residents confirm whether a reported issue is real before it's escalated — reducing false reports and building trust.",
              },
              {
                icon: MapPin,
                title: "Live Interactive Map",
                desc: "Every complaint appears on a map, color-coded by severity, so anyone can see what's happening in their area in real time.",
              },
              {
                icon: TrendingUp,
                title: "Predictive Hotspots",
                desc: "When the same issue keeps recurring in one spot, AI flags it as a hotspot — surfacing infrastructure problems before they worsen.",
              },
              {
                icon: ShieldCheck,
                title: "Full Status Tracking",
                desc: "Reported, Verified, Assigned, In Progress, Resolved — every complaint has a transparent timeline anyone can follow.",
              },
              {
                icon: Brain,
                title: "Authority Dashboard",
                desc: "Departments get a prioritized queue, city-wide analytics, and a map overview to act on what matters most first.",
              },
              {
                icon: Camera,
                title: "Gamified Participation",
                desc: "Citizens earn points for reporting and verifying issues, encouraging consistent, active community participation.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl glass p-6"
              >
                <f.icon size={20} className="text-[var(--color-amber-400)] mb-3" />
                <h3 className="font-display font-semibold text-white text-sm">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-slate-300)] leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-900)]">
          Your city gets better one report at a time.
        </h2>
        <p className="mt-3 text-[var(--color-slate-500)] max-w-md mx-auto">
          Join your neighbors in making local issues visible, verified, and
          resolved.
        </p>
        <Link
          href="/login"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--color-navy-900)] px-6 py-3 text-sm font-semibold text-white hover:scale-[1.02] transition-transform"
        >
          Get Started <ArrowRight size={15} />
        </Link>
      </section>

      <footer className="border-t border-black/5 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between text-xs text-[var(--color-slate-500)]">
          <span>© 2026 Community Hero — Built for Smart Cities</span>
          <span className="font-data">AI-Powered Civic Intelligence</span>
        </div>
      </footer>
    </main>
  );
}
