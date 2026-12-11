"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section id="top" className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-20">
      <motion.p {...fade(0)} className="text-sm font-semibold tracking-[0.25em] text-accent">
        PORTFOLIO · {profile.role.toUpperCase()}
      </motion.p>
      <motion.h1 {...fade(0.1)} className="mt-4 text-5xl font-extrabold tracking-tight sm:text-7xl">
        {profile.name}
      </motion.h1>
      <motion.p {...fade(0.2)} className="mt-6 text-xl font-semibold text-ink sm:text-2xl">
        “{profile.slogan}”
      </motion.p>
      <motion.div {...fade(0.3)} className="mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-muted sm:text-lg">
        {profile.intro.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </motion.div>

      <motion.div {...fade(0.4)} className="mt-10 flex flex-wrap gap-3">
        <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent">
          GitHub →
        </a>
        <a href={profile.blog} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent">
          Blog →
        </a>
        <a href={`mailto:${profile.email}`} className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent">
          Contact →
        </a>
      </motion.div>
    </section>
  );
}
