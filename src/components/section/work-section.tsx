"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Monogram } from "@/components/monogram";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import Markdown from "react-markdown";
import { cn } from "@/lib/utils";

export default function WorkSection() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={DATA.work[0].company}
      className="w-full grid gap-6"
    >
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <Monogram name={work.company} />
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-none flex items-center gap-2">
                    {work.company}
                    <span className="relative inline-flex items-center w-3.5 h-3.5">
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                          "translate-x-0 opacity-0",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0",
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0 rotate-0",
                          "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180",
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">{work.title}</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-0.5 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span>
                  {work.start} – {work.end}
                </span>
                <span className="hidden sm:block">{work.location}</span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground">
            <ul className="list-disc pl-4 space-y-1.5 marker:text-border">
              {work.bullets.map((b) => (
                <li key={b} className="[&_strong]:text-foreground [&_strong]:font-medium">
                  <Markdown components={{ p: ({ children }) => <>{children}</> }}>{b}</Markdown>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1">
              {work.badges.map((b) => (
                <Badge key={b} variant="outline" className="text-[11px] h-6">
                  {b}
                </Badge>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
