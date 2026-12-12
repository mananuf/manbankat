import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeader } from "@/components/section/section-header";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function WritingSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <SectionHeader pill="Research & Writing" title="Thinking in public">
        Independent technical notes on consensus, cryptography and formal verification, written
        for the open-source teams I work with. (Not peer-reviewed publications.)
      </SectionHeader>

      <div className="flex flex-wrap justify-center gap-2">
        {DATA.focus.map((f) => (
          <span
            key={f}
            className="rounded-full border border-dashed px-3 py-1 text-xs text-muted-foreground"
          >
            {f}
          </span>
        ))}
      </div>

      <ol className="flex flex-col divide-y divide-border border-y">
        {DATA.writing.map((post, id) => (
          <BlurFade key={post.href} delay={BLUR_FADE_DELAY * 14 + id * 0.04}>
            <li>
              <Link
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline gap-3 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <span className="text-xs font-mono tabular-nums text-muted-foreground">
                  {String(id + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-medium tracking-tight group-hover:underline underline-offset-4 decoration-border">
                  {post.title}
                </span>
                <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  {post.tag}
                </span>
                <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </li>
          </BlurFade>
        ))}
      </ol>
    </div>
  );
}
