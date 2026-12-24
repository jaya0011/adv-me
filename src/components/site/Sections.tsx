import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";
import { skillGroups } from "@/data/portfolio";

function Section({ id, label, title, className = "", children }: { id: string; label: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-site px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="text-sm uppercase tracking-widest text-tan-deep">{label}</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-12">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="The technology behind the work">
      <dl>
        {skillGroups.map((g) => (
          <div key={g.id} className="grid gap-2 border-t border-taupe py-5 sm:grid-cols-[14rem_1fr]">
            <dt className="font-semibold">{g.label}</dt>
            <dd className="text-muted">{g.skills.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
