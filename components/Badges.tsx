import { cn, SEVERITY_LABEL, STATUS_LABEL } from "@/lib/utils";
import { ComplaintStatus, Severity } from "@/lib/types";

const severityStyles: Record<Severity, string> = {
  low: "bg-[var(--color-teal-100)] text-[var(--color-teal-600)]",
  medium: "bg-[var(--color-amber-100)] text-[#a4670f]",
  high: "bg-[var(--color-coral-100)] text-[var(--color-coral-500)]",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        severityStyles[severity]
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{
          background:
            severity === "low"
              ? "var(--color-teal-500)"
              : severity === "medium"
              ? "var(--color-amber-500)"
              : "var(--color-coral-500)",
        }}
      />
      {SEVERITY_LABEL[severity]}
    </span>
  );
}

const statusStyles: Record<ComplaintStatus, string> = {
  reported: "bg-slate-100 text-slate-600",
  verified: "bg-[var(--color-teal-100)] text-[var(--color-teal-600)]",
  assigned: "bg-[var(--color-amber-100)] text-[#a4670f]",
  in_progress: "bg-blue-50 text-blue-700",
  resolved: "bg-[var(--color-teal-100)] text-[var(--color-teal-600)]",
};

export function StatusBadge({ status }: { status: ComplaintStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        statusStyles[status]
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
