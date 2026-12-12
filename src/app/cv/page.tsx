import { PrintButton } from "@/components/print-button";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "react-markdown";
import { ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae of ${DATA.name}: ${DATA.headline}.`,
};

const inline = { p: ({ children }: { children?: React.ReactNode }) => <>{children}</> };

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-7 mb-3 border-b pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground print:mt-4 print:mb-2 print:text-black break-after-avoid">
      {children}
    </h2>
  );
}

function Row({
  title,
  sub,
  right,
  rightSub,
}: {
  title: React.ReactNode;
  sub?: React.ReactNode;
  right?: React.ReactNode;
  rightSub?: React.ReactNode;
}) {
  return (
    <div className="flex justify-between gap-4">
      <div className="min-w-0">
        <div className="font-semibold leading-snug">{title}</div>
        {sub && <div className="text-muted-foreground print:text-neutral-700">{sub}</div>}
      </div>
      <div className="text-right text-muted-foreground print:text-neutral-700 shrink-0 tabular-nums">
        {right && <div>{right}</div>}
        {rightSub && <div>{rightSub}</div>}
      </div>
    </div>
  );
}

export default function CVPage() {
  const contactLine = [
    DATA.location,
    DATA.contact.email,
    DATA.contact.social.GitHub.url.replace("https://", ""),
    "linkedin.com/in/mananaf-bankat-719b48189",
    DATA.url.replace("https://", ""),
  ];

  return (
    <main className="cv text-sm leading-relaxed print:text-[10pt] print:leading-snug print:text-black">
      <div className="mb-8 flex items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground border rounded-lg px-2 py-1 inline-flex items-center gap-1 bg-background/70 backdrop-blur"
        >
          <ChevronLeft className="size-3" /> Home
        </Link>
        <PrintButton />
      </div>

      <article className="rounded-xl border bg-background p-6 sm:p-10 shadow-sm print:border-0 print:p-0 print:shadow-none">
        <header className="text-center">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight uppercase print:text-[20pt]">
            {DATA.name}
          </h1>
          <p className="mt-1 font-medium">{DATA.headline}</p>
          <p className="mt-2 text-xs text-muted-foreground print:text-neutral-700 flex flex-wrap justify-center gap-x-2">
            {contactLine.map((c, i) => (
              <span key={c}>
                {c}
                {i < contactLine.length - 1 && <span className="ml-2 text-border">|</span>}
              </span>
            ))}
          </p>
        </header>

        <H>Profile</H>
        <div className="space-y-2 [&_a]:no-underline [&_a]:text-inherit">
          <Markdown>{DATA.summary}</Markdown>
        </div>

        <H>Professional Experience</H>
        <div className="space-y-4">
          {DATA.work.map((w) => (
            <section key={w.company} className="break-inside-avoid">
              <Row
                title={
                  <>
                    {w.company} <span className="font-normal">| {w.title}</span>
                  </>
                }
                right={`${w.start} – ${w.end}`}
                rightSub={w.location}
              />
              <ul className="mt-1 list-disc pl-5 space-y-0.5">
                {w.bullets.map((b) => (
                  <li key={b}>
                    <Markdown components={inline}>{b}</Markdown>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <H>Education</H>
        {DATA.education.map((e) => (
          <section key={e.school} className="break-inside-avoid">
            <Row
              title={e.degree}
              sub={`${e.school}, ${e.location}. ${e.grade}`}
              right={`${e.start} – ${e.end}`}
            />
            <p className="mt-1">
              <span className="font-medium">Selected coursework: </span>
              {e.coursework.map((c) => `${c.name} (${c.score}%)`).join(", ")}.
            </p>
          </section>
        ))}

        <H>National Service &amp; Post-Graduation Timeline</H>
        <div className="space-y-3">
          {DATA.service.map((s) => (
            <section key={s.title} className="break-inside-avoid">
              <Row title={s.title} sub={s.description} right={`${s.start} – ${s.end}`} rightSub={s.location} />
            </section>
          ))}
        </div>

        <H>Selected Projects &amp; Achievements</H>
        <ul className="list-disc pl-5 space-y-0.5">
          {DATA.projects.map((p) => (
            <li key={p.title}>
              <span className="font-semibold">{p.title}</span>: {p.description}
            </li>
          ))}
        </ul>

        <H>Independent Research &amp; Technical Writing</H>
        <p className="text-xs text-muted-foreground print:text-neutral-700 mb-1">
          Publicly available technical notes, not peer-reviewed journal publications.
        </p>
        <ul className="list-disc pl-5 space-y-0.5">
          {DATA.writing.map((w) => (
            <li key={w.href}>
              <a href={w.href} className="hover:underline">
                {w.title}
              </a>{" "}
              <span className="text-muted-foreground print:text-neutral-600 text-xs">
                {w.href.replace("https://", "")}
              </span>
            </li>
          ))}
        </ul>

        <H>Research Interests</H>
        <p>{DATA.focus.join("; ")}.</p>

        <H>Technical Competencies</H>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {DATA.skills.map((g) => (
            <div key={g.group} className="contents">
              <dt className="font-semibold">{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <H>Leadership &amp; Community</H>
        <ul className="list-disc pl-5 space-y-0.5">
          {DATA.community.map((c) => (
            <li key={c.title}>
              <span className="font-semibold">{c.title}</span> ({c.dates}): {c.description}
            </li>
          ))}
        </ul>

        <H>References</H>
        <p>Academic and professional references available on request.</p>
      </article>
    </main>
  );
}
