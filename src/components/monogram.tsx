import { cn } from "@/lib/utils";

/** Initials badge used in place of company / school logos. */
export function Monogram({ name, className }: { name: string; className?: string }) {
  const initials = name
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["of", "the", "and"].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <div
      aria-hidden
      className={cn(
        "size-8 md:size-10 flex-none rounded-full border bg-muted shadow ring-2 ring-border",
        "flex items-center justify-center font-mono text-[10px] md:text-xs font-semibold text-muted-foreground",
        className,
      )}
    >
      {initials}
    </div>
  );
}
