import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-24">
      <Reveal>
        <p className="text-sm font-semibold tracking-[0.2em] text-accent">{kicker}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}
