import { projects, type Project } from "@/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import TechBadge from "./TechBadge";

function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className={`flex h-full flex-col rounded-3xl border bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(22,24,29,0.18)] ${
        p.featured ? "border-accent/40" : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
        {p.featured && <span className="rounded-full bg-accent px-2.5 py-1 text-white">MAIN</span>}
        <span className={`rounded-full px-2.5 py-1 ${p.kind === "실무" ? "bg-ink text-white" : "bg-accent-soft text-accent"}`}>{p.kind}</span>
        <span>{p.period}</span>
        <span aria-hidden>·</span>
        <span>{p.team}</span>
      </div>
      <h3 className="mt-3 text-2xl font-bold tracking-tight">{p.title}</h3>
      <p className="mt-1 font-medium text-accent">{p.subtitle}</p>
      <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>

      <ul className="mt-5 space-y-2 text-[15px] leading-relaxed">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      {p.role && (
        <div className="mt-6 rounded-2xl bg-accent-soft p-5">
          <p className="text-sm font-bold text-accent">내 역할</p>
          <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed">
            {p.role.map((r) => (
              <li key={r}>– {r}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {p.stack.map((s) => (
          <TechBadge key={s} name={s} size="sm" />
        ))}
      </div>

      {p.links && (
        <div className="mt-5 flex gap-3">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-accent hover:underline">
              {l.label} →
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [main, ...rest] = projects;
  return (
    <Section id="projects" kicker="PROJECTS" title="프로젝트">
      <Reveal>
        <ProjectCard p={main} />
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
