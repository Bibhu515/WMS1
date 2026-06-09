import { cn } from "@/lib/utils"
import type { Complaint } from "@/lib/complaints"
import { STATUS_LABELS } from "@/lib/complaints"

const statusStyles: Record<Complaint["status"], string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  in_progress: "bg-sky-100 text-sky-800 border-sky-200",
  resolved: "bg-emerald-100 text-emerald-800 border-emerald-200",
}

export function StatusBadge({ status, className }: { status: Complaint["status"]; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        statusStyles[status],
        className
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}
