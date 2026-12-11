import { skills } from "@/data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import TechBadge from "./TechBadge";

export default function Skills() {
  return (
    <Section id="skills" kicker="SKILLS" title="기술 스택">
      <div className="space-y-8">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.05}>
            <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
              <h3 className="pt-2 text-sm font-bold text-muted">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechBadge key={item} name={item} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
