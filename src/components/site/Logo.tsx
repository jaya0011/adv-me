/** The "JA" monogram: a looped J beside a pointed A, joined by a long swash. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="160 255 865 565" aria-hidden className={className}>
      <g fill="none" strokeWidth="41" strokeLinejoin="round" className="stroke-ink">
        <path d="M390 285H620C585 370 540 465 495 543C430 655 350 744 258 744C215 744 188 705 188 660C188 585 275 514 385 514C425 514 458 518 492 526" />
        <path d="M440 746C490 705 535 650 575 585C630 490 680 390 725 285L875 682C795 635 700 585 595 547" />
        <path d="M556 626C573 634 590 640 600 646C690 695 765 761 865 761C940 761 995 715 995 655C995 620 980 594 954 578" />
      </g>
      <path d="M270 793C335 790 388 765 424 729L456 759C410 800 370 809 330 808C305 807 285 801 270 793Z" className="fill-ink" />
    </svg>
  );
}
