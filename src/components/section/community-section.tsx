import { SectionHeader } from "@/components/section/section-header";
import { Timeline, TimelineConnectItem, TimelineItem } from "@/components/timeline";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";

export default function CommunitySection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8 w-full overflow-hidden">
      <SectionHeader pill="Leadership & Community" title="Teaching, mentoring, winning">
        From bootcamps to secondary-school classrooms, I&apos;ve taught beginners to code, mentored engineers and kept contributing
        to open source along the way.
      </SectionHeader>
      <Timeline>
        {DATA.community.map((item) => (
          <TimelineItem key={item.title} className="w-full flex items-start justify-between gap-10">
            <TimelineConnectItem className="flex items-start justify-center">
              <div className="size-10 bg-card z-10 shrink-0 rounded-full border shadow ring-2 ring-border flex items-center justify-center">
                <span className="size-2 rounded-full bg-foreground/70" />
              </div>
            </TimelineConnectItem>
            <div className="flex flex-1 flex-col justify-start gap-1.5 min-w-0">
              <time className="text-xs text-muted-foreground">{item.dates}</time>
              <h3 className="font-semibold leading-tight flex flex-wrap items-center gap-2">
                {item.title}
                {"win" in item && item.win && (
                  <Badge className="text-[11px] h-5">🏆 {item.win}</Badge>
                )}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
