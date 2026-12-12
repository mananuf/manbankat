"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  kind: string;
  href?: string;
  description: string;
  dates: string;
  active?: boolean;
  tags: readonly string[];
  links?: readonly { icon: React.ReactNode; type: string; href: string }[];
  className?: string;
}

export function ProjectCard({
  title,
  kind,
  href,
  description,
  dates,
  active,
  tags,
  links,
  className,
}: Props) {
  const card = (
      <div
        className={cn(
          "group relative flex flex-col h-full gap-3 p-5 border border-border rounded-xl bg-card/60 backdrop-blur-sm overflow-hidden transition-all duration-200",
          href && "hover:ring-2 hover:ring-muted hover:-translate-y-0.5",
          className,
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-foreground/[0.04] blur-2xl transition-opacity group-hover:opacity-100 opacity-60"
        />
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
              {kind}
            </span>
            <h3 className="font-semibold text-lg leading-tight flex items-center gap-2">
              {title}
              {active && (
                <span className="relative flex size-2" title="Active">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
              )}
            </h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          {href && (
            <ArrowUpRight
              className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden
            />
          )}
        </div>
        <div className="text-xs sm:text-sm flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        <div className="flex flex-wrap gap-1 mt-auto">
          {tags.map((tag) => (
            <Badge key={tag} className="text-[11px] font-medium h-6 w-fit px-2" variant="outline">
              {tag}
            </Badge>
          ))}
          {links?.map((link) => (
            <Badge key={link.href} className="text-[11px] h-6 gap-1">
              {link.icon}
              {link.type}
            </Badge>
          ))}
        </div>
      </div>
  );

  return href ? (
    <Link href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
      {card}
    </Link>
  ) : (
    card
  );
}
