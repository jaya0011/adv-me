import { profile } from "@/data/portfolio";
import { Logo } from "./Logo";

/** Opening screen on first load and reload: the monogram draws itself, then the curtain lifts. */
export function Loader() {
  return (
    <div aria-hidden className="loader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-cream motion-reduce:hidden">
      <Logo draw className="h-32 w-[12.3rem]" />
      <span className="loader-name px-2 font-script text-4xl">{profile.name}</span>
      <span className="h-1 w-40 overflow-hidden rounded-full bg-taupe/30">
        <span className="loader-bar block h-full bg-tan" />
      </span>
    </div>
  );
}
