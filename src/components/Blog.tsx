import { blog } from "@/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Blog() {
  return (
    <Section id="blog" kicker="BLOG" title="기록">
      <Reveal>
        <a
          href={blog.href}
          target="_blank"
          rel="noreferrer"
          className="group block rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_40px_-12px_rgba(22,24,29,0.18)]"
        >
          <p className="text-sm font-semibold text-muted">Tistory</p>
          <h3 className="mt-2 text-3xl font-bold">
            {blog.name} <span className="text-accent transition group-hover:translate-x-1">→</span>
          </h3>
          <p className="mt-3 text-muted">{blog.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {blog.tags.map((t) => (
              <span key={t} className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                #{t}
              </span>
            ))}
          </div>
        </a>
      </Reveal>
    </Section>
  );
}
