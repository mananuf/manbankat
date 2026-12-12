"use client";

import { Download } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 h-9 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer"
    >
      <Download className="size-4" /> Download PDF
    </button>
  );
}
