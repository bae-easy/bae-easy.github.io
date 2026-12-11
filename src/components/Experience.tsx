"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { career, certificates, education, type TimelineItem } from "@/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

function Item({ item }: { item: TimelineItem }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="relative border-l border-line pb-8 pl-6 last:pb-0">
      <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
      <p className="text-sm font-semibold text-muted">{item.period}</p>
      <h4 className="mt-1 text-lg font-bold leading-snug">
        {item.titleHref ? (
          <a href={item.titleHref} target="_blank" rel="noreferrer" className="hover:text-accent hover:underline">
            {item.title}
          </a>
        ) : (
          item.title
        )}
      </h4>
      <p className="mt-0.5 text-accent">
        {item.orgHref ? (
          <a href={item.orgHref} target="_blank" rel="noreferrer" className="hover:underline">
            {item.org}
          </a>
        ) : (
          item.org
        )}
      </p>
      {item.details && (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mt-3 text-sm font-semibold text-muted transition hover:text-ink"
          >
            <span className={`inline-block transition-transform ${open ? "rotate-180" : ""}`}>▼</span> 상세 내용 {open ? "접기" : "보기"}
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-1.5 rounded-2xl border border-line bg-white p-4 text-[15px] leading-relaxed">
                  {item.details.map((d) => (
                    <li key={d}>– {d}</li>
                  ))}
                </div>
              </motion.ul>
            )}
          </AnimatePresence>
        </>
      )}
    </li>
  );
}

function Column({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <Reveal>
      <h3 className="mb-6 text-sm font-bold tracking-widest text-muted">{title}</h3>
      <ul>
        {items.map((item) => (
          <Item key={item.title + item.org} item={item} />
        ))}
      </ul>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <Section id="experience" kicker="EXPERIENCE" title="경력 & 교육">
      <div className="grid gap-14 md:grid-cols-2">
        <Column title="CAREER" items={career} />
        <Column title="EDUCATION" items={education} />
      </div>
      <Reveal>
        <h3 className="mb-4 mt-16 text-sm font-bold tracking-widest text-muted">CERTIFICATES & AWARDS</h3>
        <ul className="flex flex-wrap gap-3">
          {certificates.map((c) => (
            <li key={c.title} className="rounded-2xl border border-line bg-white px-5 py-3">
              <span className="font-semibold">{c.title}</span>
              <span className="ml-2 text-sm text-muted">{c.date}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
