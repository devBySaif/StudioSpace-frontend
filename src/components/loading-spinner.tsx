import { LoaderCircle } from "lucide-react"
import { cn } from "cn"

export function LoadingSpinner({
  label = "Loading...",
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex items-center justify-center gap-3", className)}
    >
      <LoaderCircle
        className="size-5 shrink-0 animate-spin text-[#4d5a40]"
        aria-hidden
      />
      <span className="text-sm text-zinc-600">{label}</span>
    </div>
  )
}
