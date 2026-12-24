import { MapPin, UserPlus } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import { GitHubIcon } from "../ui/icons";

const handle = profile.github.split("/").pop();

/* A snapshot of the GitHub profile; it is not fetched live, so update it here now and then. */
const CONTRIBUTIONS = "3,161";
const REPOS = [
  { name: "MendingMinds", lang: "JavaScript", dot: "#f1e05a" },
  { name: "First Rank", lang: "TypeScript", dot: "#3178c6" },
  { name: "Global HRBook", lang: "TypeScript", dot: "#3178c6" },
  { name: "Dhawada", lang: "Next.js", dot: "#f3ece3" },
  { name: "BroBuzz", lang: "Next.js", dot: "#f3ece3" },
  { name: "Gessure" },
];

/* The graph's greens. The pattern is decorative, not day-by-day data. */
const GREENS = ["#2f2a22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const PATTERN = [1, 1, 2, 1, 0, 1, 2, 3, 1, 1, 0, 2, 1, 4, 1, 2, 1];
const CELLS = Array.from({ length: 26 * 7 }, (_, i) => PATTERN[(i * 7 + Math.floor(i / 11)) % PATTERN.length]);

/** A browser window showing the GitHub profile; the whole thing links to it. */
export function GitHubWindow() {
  return (
    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={`${profile.name} on GitHub: ${handle}`} className="group block [perspective:1600px]">
      <div className="rounded-3xl bg-gradient-to-br from-[#ead8bf] to-[#c8a982] p-1.5 shadow-[0_40px_60px_-25px_rgba(74,48,32,0.55)] transition-transform duration-500 group-hover:[transform:none] lg:[transform:rotateY(-9deg)_rotate(-1deg)]">
        <div aria-hidden className="@container overflow-hidden rounded-[1.2rem] bg-[#221b16] text-[#f3ece3]">
          <div className="flex items-center gap-[1.2cqw] border-b border-[#453930] px-[2.8cqw] py-[1.8cqw] text-[2.3cqw] text-[#d8ccbe]">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span key={c} className="h-[1.9cqw] w-[1.9cqw] rounded-full" style={{ background: c }} />
            ))}
            <span className="ml-[2.5cqw] flex flex-1 items-center gap-[1.6cqw] rounded-lg bg-[#362c25] px-[2cqw] py-[0.9cqw]">
              <GitHubIcon className="h-[3cqw] w-[3cqw]" />
              github.com/{handle}
            </span>
          </div>

          <div className="grid grid-cols-[27cqw_1fr] gap-[3.5cqw] p-[3.2cqw]">
            <div>
              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-full border-[0.6cqw] border-[#f3ece3] bg-[#e8dccb]">
                  <Image src="/jaya-arora-cutout.webp" alt="" fill preload sizes="12rem" className="object-cover object-top" />
                </div>
                <span className="absolute bottom-[1.5cqw] right-[1.5cqw] h-[3.6cqw] w-[3.6cqw] rounded-full border-[0.5cqw] border-[#221b16] bg-[#39b54a]" />
              </div>
              <p className="mt-[2.5cqw] text-[3.8cqw] font-semibold leading-tight">{profile.name}</p>
              <p className="text-[2.7cqw] text-[#c4b6a6]">{handle} · she/her</p>
              <p className="mt-[2cqw] flex items-center justify-center gap-[1cqw] rounded-lg bg-[#e3caa5] py-[1.1cqw] text-[2.4cqw] font-semibold text-[#2b2019]">
                <UserPlus className="h-[2.8cqw] w-[2.8cqw]" />
                Follow
              </p>
              <p className="mt-[2cqw] text-[2.15cqw] leading-relaxed text-[#e6dbcd]">Full-stack developer and BCA graduate, currently pursuing an MSc in Computer Science. I build reliable web and mobile apps.</p>
              <p className="mt-[2cqw] flex items-center gap-[0.8cqw] text-[2.1cqw] text-[#c4b6a6]">
                <MapPin className="h-[2.4cqw] w-[2.4cqw]" />
                Amritsar, Punjab
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-[2.6cqw] font-medium">Popular repositories</p>
              <ul className="mt-[1.6cqw] grid grid-cols-2 gap-[1.4cqw]">
                {REPOS.map((r) => (
                  <li key={r.name} className="rounded-lg border border-[#4a3d33] px-[1.7cqw] py-[1cqw]">
                    <p className="truncate text-[2.4cqw] font-semibold text-[#58a6ff]">{r.name}</p>
                    <p className="mt-[0.4cqw] flex h-[2.6cqw] items-center gap-[1cqw] text-[1.9cqw] text-[#c4b6a6]">
                      {r.lang && (
                        <>
                          <span className="h-[1.6cqw] w-[1.6cqw] rounded-full" style={{ background: r.dot }} />
                          {r.lang}
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-[2.5cqw] text-[3cqw] font-medium">{CONTRIBUTIONS} contributions in the last year</p>
              <div className="mt-[1.4cqw] rounded-lg border border-[#4a3d33] p-[1.4cqw]">
                <div className="grid grid-flow-col grid-rows-7 gap-[0.5cqw]">
                  {CELLS.map((level, i) => (
                    <span key={i} className="aspect-square rounded-[1px]" style={{ background: GREENS[level] }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}
