import Link from "next/link";
import { InProgress } from "@/components/home/building";
import { Reveal } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import type { Project } from "@/lib/projects";

/** Bento rhythm: wide, narrow / narrow, wide — repeats. A lone card on the last row spans the full width. */
const span = (i: number, total: number) => {
  if (i === total - 1 && (i % 4 === 2 || i % 4 === 0)) return "md:col-span-3";
  return i % 4 === 0 || i % 4 === 3 ? "md:col-span-2" : "";
};
const isWide = (i: number, total: number) => span(i, total) !== "";

export function Featured({ projects }: { projects: Project[] }) {
  return (
    <Section
      id="work"
      eyebrow="01 / Work"
      title="Projects"
      action={
        <Link href="/projects" className="btn btn-glass glass">
          All projects <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.slug} className={span(i, projects.length)}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <ProjectCard project={p} wide={isWide(i, projects.length)} />
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-16">
        <InProgress />
      </div>
    </Section>
  );
}
