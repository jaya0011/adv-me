import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";
import { education, process, profile, projects, services, skillGroups } from "@/data/portfolio";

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

export function About() {
  return (
    <Section id="about" label="About" title="One developer, the whole stack." className="bg-cream">
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="self-start">
          {education.map((e) => (
            <li key={e.degree} className="border-t border-taupe py-4">
              <p className="font-semibold">{e.degree}</p>
              <p className="text-muted">
                {e.school} · {e.status}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" label="Work" title="Selected work, built for real businesses">
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.id} className="group transition-transform duration-300 hover:-translate-y-1">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-taupe">
              {p.shot ? (
                <Image src={p.shot} alt={`Screenshot of ${p.name}`} fill sizes="(min-width: 768px) 34rem, 90vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <div className="grid h-full place-items-center bg-ink px-6 text-center text-3xl font-semibold italic text-sand">{p.name}</div>
              )}
            </div>
            <p className="mt-4 text-sm text-tan-deep">{p.type}</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-tan-deep">
                  {p.name} ↗
                </a>
              ) : (
                p.name
              )}
            </h3>
            <p className="mt-2 text-muted">{p.tagline}</p>
            {p.tech.length > 0 && <p className="mt-3 text-sm text-muted">{p.tech.slice(0, 5).join(" · ")}</p>}
          </li>
        ))}
      </ul>
    </Section>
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
