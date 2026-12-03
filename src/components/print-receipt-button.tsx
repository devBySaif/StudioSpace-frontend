"use client"

import { Printer } from "lucide-react"

export function PrintReceiptButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex h-10 items-center gap-2 rounded-full bg-[#4d5a40] px-5 text-sm font-medium text-white hover:bg-[#3f4b34]"
    >
      <Printer className="size-4" aria-hidden />
      Print / Save as PDF
    </button>
  )
}
