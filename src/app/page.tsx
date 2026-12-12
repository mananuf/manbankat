import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Monogram } from "@/components/monogram";
import CommunitySection from "@/components/section/community-section";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import WritingSection from "@/components/section/writing-section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: DATA.url,
  jobTitle: DATA.headline,
  image: new URL(DATA.avatarUrl, DATA.url).toString(),
  email: `mailto:${DATA.contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Jos", addressCountry: "NG" },
  alumniOf: DATA.education.map((e) => e.school),
  sameAs: [DATA.contact.social.GitHub.url, DATA.contact.social.LinkedIn.url],
  knowsAbout: DATA.skills.flatMap((g) => g.items),
}).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />

      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border bg-background/70 backdrop-blur px-3 py-1 text-xs text-muted-foreground">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to roles &amp; AI/ML research opportunities
                </span>
              </BlurFade>
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.shortName}`}
              />
              <BlurFadeText
                className="text-lg font-medium tracking-tight sm:text-xl"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.headline}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg"
                delay={BLUR_FADE_DELAY * 3}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 4}>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href="/cv"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 h-9 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    <Download className="size-4" /> Résumé / CV
                  </Link>
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border bg-background/70 backdrop-blur px-4 h-9 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    GitHub <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link
                    href={DATA.locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 h-9 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <MapPin className="size-3.5" /> {DATA.location}
                  </Link>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-xl border bg-border">
              {DATA.stats.map((s) => (
                <div key={s.label} className="bg-background/80 backdrop-blur p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight tabular-nums">{s.value}</dd>
                  <dd className="text-xs text-muted-foreground leading-snug mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert prose-strong:text-foreground prose-a:text-foreground prose-a:underline-offset-4 prose-a:decoration-border">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 10}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((edu) => (
            <BlurFade key={edu.school} delay={BLUR_FADE_DELAY * 11}>
              <div className="flex flex-col gap-4">
                <Link
                  href={edu.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    <Monogram name={edu.school} />
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {edu.school}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          aria-hidden
                        />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {edu.degree} · {edu.grade}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                    {edu.start} – {edu.end}
                  </div>
                </Link>
                <div className="ml-11 md:ml-13">
                  <p className="text-xs uppercase tracking-wider font-mono text-muted-foreground mb-2">
                    Selected coursework
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {edu.coursework.map((c) => (
                      <li key={c.name} className="flex flex-col gap-1">
                        <div className="flex justify-between text-xs">
                          <span>{c.name}</span>
                          <span className="tabular-nums text-muted-foreground">{c.score}%</span>
                        </div>
                        <div className="h-1 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-foreground/60"
                            style={{ width: `${c.score}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="grid gap-4">
            {DATA.skills.map((group, gi) => (
              <BlurFade key={group.group} delay={BLUR_FADE_DELAY * 13 + gi * 0.05}>
                <div className="grid sm:grid-cols-[140px_1fr] gap-2 items-start">
                  <h3 className="text-xs uppercase tracking-wider font-mono text-muted-foreground pt-2">
                    {group.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill}
                        className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-3 flex items-center"
                      >
                        <span className="text-foreground text-sm font-medium">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="writing">
        <BlurFade delay={BLUR_FADE_DELAY * 15}>
          <WritingSection />
        </BlurFade>
      </section>

      <section id="community">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <CommunitySection />
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 17}>
          <ContactSection />
        </BlurFade>
      </section>

      <footer className="text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {DATA.name} · References available on request
      </footer>
    </main>
  );
}
