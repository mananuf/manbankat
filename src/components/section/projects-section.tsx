import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section/section-header";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <SectionHeader pill="Projects" title="Infrastructure, payments & products">
        From consensus clients and EVMs to stablecoin payments for people the banking system
        underserves. Here&apos;s a selection of what I&apos;ve built and led.
      </SectionHeader>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr w-full">
        {DATA.projects.map((project, id) => (
          <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 12 + id * 0.05} className="h-full">
            <ProjectCard
              href={project.href || undefined}
              title={project.title}
              kind={project.kind}
              description={project.description}
              dates={project.dates}
              active={project.active}
              tags={project.technologies}
              links={project.links}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
