import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";
import { process, services, skillGroups } from "@/data/portfolio";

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

export function Services() {
  return (
    <Section id="services" label="Services" title="Services that take you from idea to launch" className="bg-cream">
      <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.title} className="border-t border-taupe py-6">
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-muted">{s.desc}</p>
          </li>
        ))}
      </ul>
      <h3 className="mt-16 text-2xl font-semibold tracking-tight">How a project runs</h3>
      <ol className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
        {process.map((p, i) => (
          <li key={p.step}>
            <p className="text-sm text-tan-deep">0{i + 1}</p>
            <p className="mt-1 font-semibold">{p.step}</p>
            <p className="text-sm text-muted">{p.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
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
