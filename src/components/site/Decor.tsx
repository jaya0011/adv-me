/* The hero's backdrop. All decorative, so hidden from screen readers. */

/** A small square of dots. */
function Dots({ className }: { className: string }) {
  return <span className={`absolute size-24 bg-[radial-gradient(circle,rgb(155_118_85/0.35)_2px,transparent_2.5px)] bg-[length:1.25rem_1.25rem] ${className}`} />;
}

/** Soft sweeping shapes, dot grids, and two brown waves along the bottom. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* phones and tablets: shapes that keep their proportions, since the wide sweep below would be squashed into streaks */}
      <div className="lg:hidden">
        <svg viewBox="0 0 200 200" className="absolute right-0 top-0 w-44 sm:w-72">
          <path fill="#f3e2d1" d="M40 0C55 50 100 55 135 75S170 140 200 160V0Z" />
          <path fill="#e9d3bd" d="M105 0C110 35 145 35 165 52S180 90 200 98V0Z" />
        </svg>
        <span className="absolute -left-40 top-[30%] size-80 rounded-full bg-[radial-gradient(closest-side,#f1dcc8,transparent)]" />
        {/* a warm glow for the desk to sit in */}
        <span className="absolute bottom-6 left-1/2 aspect-square w-[140%] max-w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,#eed7c0,transparent)]" />
        <Dots className="-right-2 top-[44%] opacity-60" />
      </div>
      <svg viewBox="0 0 1672 870" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full lg:block">
        <path fill="#f3e2d1" d="M1420 0C1360 130 1250 215 1120 270C990 325 960 420 900 520C1040 420 1150 390 1280 330C1440 250 1500 130 1672 110V0Z" />
        <path fill="#e9d3bd" d="M1672 110C1520 125 1440 215 1330 300C1250 360 1230 450 1300 520C1400 610 1560 560 1672 470Z" />
      </svg>
      <Dots className="left-3 top-[12%] hidden lg:block" />
      <Dots className="right-3 top-[14%] hidden lg:block" />
      <Dots className="bottom-[12%] right-6 hidden lg:block" />
      <svg viewBox="0 0 1672 130" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-16 w-full lg:h-24">
        <path fill="#d9bfa6" d="M0 54C220 12 430 40 660 66S1100 108 1340 76S1580 30 1672 40V130H0Z" />
        <path fill="#29231e" d="M0 100C240 70 470 92 700 108S1130 124 1360 104S1580 80 1672 84V130H0Z" />
      </svg>
    </div>
  );
}

/**
 * Flat bars and dots for a lower section, kept well inside it so nothing is cut off where two
 * sections meet. `flip` mirrors it.
 */
export function Flourish({ flip, bars = true, className = "inset-0" }: { flip?: boolean; bars?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute overflow-hidden ${className} ${flip ? "-scale-x-100" : ""}`}>
      {/* flat bars stepping in from the side */}
      {bars && (
        <div className="absolute right-0 top-[20%] hidden flex-col items-end gap-3 sm:flex">
          <span className="h-5 w-16 rounded-l-full bg-[#f3e2d1] lg:w-24" />
          <span className="h-5 w-24 rounded-l-full bg-[#ecd8c3] lg:w-36" />
          <span className="h-5 w-10 rounded-l-full bg-[#f3e2d1] lg:w-16" />
          <span className="mr-6 h-px w-20 bg-[#d9bfa6] lg:w-28" />
        </div>
      )}
      <Dots className="left-3 top-[22%] hidden lg:block" />
      <Dots className="bottom-[14%] right-4 opacity-60 lg:opacity-100" />
    </div>
  );
}
