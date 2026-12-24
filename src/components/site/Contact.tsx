"use client";

import { profile } from "@/data/portfolio";

const FIELD = "w-full rounded-lg border border-taupe/60 bg-transparent px-4 py-3 text-cream placeholder:text-taupe focus:border-cream";

export function Contact() {
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const subject = `Project enquiry${name ? ` from ${name}` : ""}`;
    const body = `Hi Jaya,\n\n${data.get("message")}\n\n${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Instagram", href: profile.instagram },
  ];

  return (
    <footer id="contact" className="bg-ink text-cream">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Got an idea?
            <br />
            <em className="text-taupe">Let&rsquo;s build it.</em>
          </h2>
          <a href={`mailto:${profile.email}`} className="mt-8 block break-all text-xl underline underline-offset-4">
            {profile.email}
          </a>
          <p className="mt-2 text-taupe">{profile.location}</p>
          <ul className="mt-8 flex flex-wrap gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-taupe">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={send} className="space-y-4">
          <input name="name" aria-label="Your name" placeholder="Your name" className={FIELD} />
          <textarea name="message" required rows={5} aria-label="Tell me about your project" placeholder="Tell me about your project" className={`${FIELD} resize-none`} />
          <button type="submit" className="cursor-pointer rounded-lg bg-cream px-5 py-3.5 text-ink transition-colors hover:bg-taupe">
            Send via email ↗
          </button>
        </form>
      </div>
      <p className="mx-auto max-w-site border-t border-taupe/30 px-5 py-6 text-sm text-taupe sm:px-8">© {profile.name}</p>
    </footer>
  );
}
