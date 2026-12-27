/* The hero's backdrop. All decorative, so hidden from screen readers. */

/** A small square of dots. */
function Dots({ className }: { className: string }) {
  return <span className={`absolute size-24 bg-[radial-gradient(circle,rgb(155_118_85/0.35)_2px,transparent_2.5px)] bg-[length:1.25rem_1.25rem] ${className}`} />;
}

/** Soft sweeping shapes, dot grids, and the two brown hills along the bottom. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 1672 870" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path fill="#f3e2d1" d="M1420 0C1360 130 1250 215 1120 270C990 325 960 420 900 520C1040 420 1150 390 1280 330C1440 250 1500 130 1672 110V0Z" />
        <path fill="#e9d3bd" d="M1672 110C1520 125 1440 215 1330 300C1250 360 1230 450 1300 520C1400 610 1560 560 1672 470Z" />
      </svg>
      <Dots className="left-3 top-[12%] hidden lg:block" />
      <Dots className="right-3 top-[14%] hidden lg:block" />
      <Dots className="bottom-[12%] right-6 hidden lg:block" />
      <svg viewBox="0 0 1672 130" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-16 w-full lg:h-24">
        <path fill="#d9bfa6" d="M0 40C110 20 230 62 380 84S640 92 800 130H0Z" />
        <path fill="#3b2a22" d="M180 130C330 112 470 108 570 72S730 30 860 62S1130 130 1420 108S1600 100 1672 84V130Z" />
        <path fill="#29231e" d="M0 104C130 78 280 104 420 120S700 108 900 122H1672V130H0Z" />
      </svg>
    </div>
  );
}
