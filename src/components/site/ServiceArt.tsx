"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// One small scene per service, drawn in the site's browns on a 320 x 220 canvas.
// The parent's "hide" / "show" variants drive the entrances; idle loops are plain CSS,
// so the reduced-motion rule in globals.css switches them off.
const CREAM = "#f8f5ef";
const SAND = "#ede6da";
const TAUPE = "#b9a995";
const TAN = "#9b7655";
const DEEP = "#755539";
const INK = "#29231e";

const spin = "origin-center animate-spin [transform-box:fill-box] [animation-duration:9s]";
const bob = "animate-float [animation-duration:4s]";

/** Springs into place from its own centre. */
function Pop({ d = 0, x = 0, y = 14, children }: { d?: number; x?: number; y?: number; children: ReactNode }) {
  return (
    <motion.g
      custom={d}
      variants={{
        hide: { opacity: 0, x, y, scale: 0.85 },
        show: (delay: number) => ({ opacity: 1, x: 0, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 20, delay } }),
      }}
    >
      {children}
    </motion.g>
  );
}

/** A line that draws itself. */
function Draw({ d, delay = 0.25, color = TAN, width = 3 }: { d: string; delay?: number; color?: string; width?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      custom={delay}
      variants={{
        hide: { pathLength: 0, opacity: 0 },
        show: (wait: number) => ({ pathLength: 1, opacity: 1, transition: { duration: 0.7, delay: wait } }),
      }}
    />
  );
}

function Box({ x, y, w, h, r = 6, fill = CREAM }: { x: number; y: number; w: number; h: number; r?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;
}

/** A browser window with its title bar. */
function Win({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <Box x={x + 8} y={y + 8} w={w} h={h} r={12} fill={TAN} />
      <Box x={x} y={y} w={w} h={h} r={12} />
      <path d={`M${x} ${y + 24}H${x + w}`} stroke={TAUPE} />
      {[TAN, TAUPE, SAND].map((c, i) => (
        <circle key={c} cx={x + 14 + i * 11} cy={y + 12} r="3.5" fill={c} />
      ))}
    </>
  );
}

function Cylinder({ y, fill, top }: { y: number; fill: string; top: string }) {
  return (
    <>
      <path d={`M105 ${y}v30c0 10 25 18 55 18s55-8 55-18V${y}Z`} fill={fill} />
      <ellipse cx="160" cy={y} rx="55" ry="17" fill={top} />
    </>
  );
}

const SCENES: Record<string, ReactNode> = {
  // full stack: three layers, one on another
  Layers: (
    <>
      {[
        { y: 138, top: TAN, side: DEEP },
        { y: 104, top: TAUPE, side: TAN },
        { y: 70, top: CREAM, side: TAUPE },
      ].map((l, i) => (
        <Pop key={l.y} d={i * 0.15} y={-50}>
          <g className={i === 2 ? bob : undefined}>
            <path d={`M70 ${l.y}l90 40 90-40v12l-90 40-90-40Z`} fill={l.side} />
            <path d={`M70 ${l.y}l90-40 90 40-90 40Z`} fill={l.top} />
          </g>
        </Pop>
      ))}
      <Draw d="M143 62l-16 8 16 8M177 62l16 8-16 8M167 57l-14 26" delay={0.6} color={DEEP} />
    </>
  ),
  // web app: a dashboard with a chart
  AppWindow: (
    <>
      <Win x={55} y={30} w={200} h={150} />
      <Box x={65} y={64} w={36} h={106} fill={SAND} />
      {[76, 90, 104].map((y) => (
        <Box key={y} x={72} y={y} w={22} h={5} r={2} fill={TAUPE} />
      ))}
      {[
        [115, 34, TAUPE],
        [140, 54, TAN],
        [165, 44, TAUPE],
        [190, 74, DEEP],
        [215, 62, TAN],
      ].map(([x, h, c], i) => (
        <Pop key={x} d={0.2 + i * 0.08} y={30}>
          <Box x={Number(x)} y={166 - Number(h)} w={18} h={Number(h)} r={4} fill={String(c)} />
        </Pop>
      ))}
      <Draw d="M120 100l26-20 24 12 30-24 28 8" delay={0.7} color={INK} />
    </>
  ),
  // mobile: two phones
  Smartphone: (
    <>
      <Pop d={0.15} x={40}>
        <g transform="rotate(10 205 120)">
          <Box x={168} y={45} w={80} h={150} r={16} fill={TAN} />
          <Box x={176} y={60} w={64} h={120} r={6} fill={SAND} />
          <circle cx="208" cy="100" r="18" fill={TAUPE} />
          <Box x={186} y={132} w={44} h={8} r={4} fill={TAN} />
          <Box x={192} y={148} w={32} h={8} r={4} fill={TAUPE} />
        </g>
      </Pop>
      <Pop x={-40}>
        <g className={bob}>
          <Box x={92} y={28} w={92} h={170} r={18} />
          <Box x={100} y={42} w={76} h={142} r={8} fill={SAND} />
          <Box x={124} y={33} w={28} h={5} r={2} fill={TAUPE} />
          <Box x={108} y={52} w={60} h={48} r={8} fill={DEEP} />
          {[110, 130, 150].map((y) => (
            <g key={y}>
              <circle cx="116" cy={y + 6} r="6" fill={TAN} />
              <Box x={128} y={y + 3} w={38} h={6} r={3} fill={TAUPE} />
            </g>
          ))}
        </g>
      </Pop>
    </>
  ),
  // WordPress: a page being written, with a pencil
  Newspaper: (
    <>
      <Win x={60} y={30} w={180} h={155} />
      <Pop d={0.2}>
        <Box x={74} y={66} w={152} h={46} fill={TAUPE} />
        <path d="M74 112l38-28 26 18 20-12 32 22Z" fill={TAN} />
        <circle cx="200" cy="80" r="8" fill={CREAM} />
      </Pop>
      <Draw d="M76 128H170" color={INK} width={7} />
      {[146, 160, 172].map((y, i) => (
        <Draw key={y} d={`M76 ${y}H${i === 2 ? 160 : 216}`} delay={0.4 + i * 0.15} color={TAUPE} width={4} />
      ))}
      <Pop d={0.6} x={30} y={-30}>
        <g className={bob}>
          <g transform="rotate(40 248 100)">
            <Box x={238} y={55} w={20} h={76} r={3} fill={TAN} />
            <Box x={238} y={55} w={20} h={14} r={3} fill={SAND} />
            <path d="M238 131h20l-10 20Z" fill={CREAM} />
            <path d="M244 143h8l-4 8Z" fill={INK} />
          </g>
        </g>
      </Pop>
    </>
  ),
  // plugins: a piece that slots in
  Puzzle: (
    <>
      <Pop x={-40}>
        <path d="M62 62h38c-6-26 36-26 30 0h38v38c26-6 26 36 0 30v38H62Z" fill={CREAM} />
        <Draw d="M96 108l-14 14 14 14M126 108l14 14-14 14" delay={0.5} color={DEEP} width={4} />
      </Pop>
      <Pop d={0.25} x={70} y={-20}>
        <g className={bob}>
          <path d="M188 62h70v106h-70v-38c26 6 26-36 0-30Z" fill={TAN} />
          <path d="M225 96v32M209 112h32" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
        </g>
      </Pop>
    </>
  ),
  // ecommerce: a parcel dropping into the cart
  ShoppingBag: (
    <>
      <Draw d="M62 60h28l26 90h112l22-66H98" color={CREAM} width={8} delay={0.1} />
      <Pop d={0.45} y={-60}>
        <g className={bob}>
          <Box x={128} y={62} w={52} h={52} fill={TAN} />
          <Box x={150} y={62} w={9} h={52} r={0} fill={SAND} />
          <Box x={188} y={78} w={36} h={36} fill={TAUPE} />
        </g>
      </Pop>
      {[126, 214].map((cx) => (
        <Pop key={cx} d={0.3}>
          <circle cx={cx} cy="176" r="13" fill={TAN} />
          <circle cx={cx} cy="176" r="5" fill={CREAM} />
        </Pop>
      ))}
      <Pop d={0.8}>
        <circle cx="244" cy="56" r="20" fill={CREAM} />
        <Draw d="M234 56l7 7 13-14" delay={1} color={DEEP} width={4} />
      </Pop>
    </>
  ),
  // API: two ends passing data
  Cable: (
    <>
      <Draw d="M100 90C150 30 170 190 222 130" color={TAUPE} width={4} />
      <path d="M100 90C150 30 170 190 222 130" fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeDasharray="1 27">
        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="0.8s" repeatCount="indefinite" />
      </path>
      <Pop x={-30}>
        <Box x={38} y={62} w={72} h={60} r={12} />
        <Draw d="M66 78c-10 0 0 14-12 14 12 0 2 14 12 14M82 78c10 0 0 14 12 14-12 0-2 14-12 14" delay={0.4} color={DEEP} />
      </Pop>
      <Pop d={0.2} x={30}>
        <Box x={210} y={98} w={72} h={64} r={12} fill={TAN} />
        {[112, 128, 144].map((y) => (
          <g key={y}>
            <Box x={222} y={y} w={48} h={8} r={4} fill={SAND} />
            <circle cx="262" cy={y + 4} r="2.5" fill={DEEP} />
          </g>
        ))}
      </Pop>
    </>
  ),
  // database: stacked discs
  Database: (
    <>
      <Pop d={0} y={-40}>
        <Cylinder y={140} fill={DEEP} top={TAN} />
      </Pop>
      <Pop d={0.15} y={-40}>
        <Cylinder y={102} fill={TAN} top={TAUPE} />
      </Pop>
      <Pop d={0.3} y={-40}>
        <g className={bob}>
          <Cylinder y={58} fill={TAUPE} top={CREAM} />
        </g>
      </Pop>
      <Draw d="M222 76h36v36h-18M98 118H62v40h36" delay={0.6} color={CREAM} />
      {[
        [240, 112],
        [98, 158],
      ].map(([x, y]) => (
        <Pop key={x} d={1}>
          <circle cx={x} cy={y} r="7" fill={CREAM} className="animate-pulse" />
        </Pop>
      ))}
    </>
  ),
  // one side of the stack: screen on the left, server on the right
  SplitSquareHorizontal: (
    <>
      <Pop x={-40}>
        <Box x={52} y={45} w={100} h={135} r={12} />
        <Box x={64} y={58} w={76} h={36} fill={TAUPE} />
        <Box x={64} y={104} w={34} h={34} fill={SAND} />
        <Box x={106} y={104} w={34} h={34} fill={SAND} />
        <Box x={64} y={150} w={76} h={14} r={7} fill={TAN} />
      </Pop>
      <Pop d={0.2} x={40}>
        <Box x={168} y={45} w={100} h={135} r={12} fill={TAN} />
        {[58, 98, 138].map((y, i) => (
          <g key={y}>
            <Box x={180} y={y} w={76} h={28} fill={INK} />
            <circle cx="194" cy={y + 14} r="4" fill={SAND} className="animate-pulse" style={{ animationDelay: `${i * 0.4}s` }} />
            <Box x={210} y={y + 11} w={34} h={6} r={3} fill={TAUPE} />
          </g>
        ))}
      </Pop>
      <Draw d="M160 30v165" delay={0.5} color={CREAM} />
    </>
  ),
  // portfolio site: a profile and work tiles
  BriefcaseBusiness: (
    <>
      <Win x={55} y={30} w={200} h={155} />
      <Pop d={0.2}>
        <circle cx="90" cy="86" r="20" fill={TAN} />
        <circle cx="90" cy="80" r="7" fill={SAND} />
        <path d="M78 98c2-14 22-14 24 0Z" fill={SAND} />
      </Pop>
      <Draw d="M122 80h90" color={INK} width={7} />
      <Draw d="M122 96h62" delay={0.4} color={TAUPE} width={4} />
      {[70, 129, 188].map((x, i) => (
        <Pop key={x} d={0.4 + i * 0.12}>
          <Box x={x} y={120} w={52} h={52} fill={[TAUPE, TAN, DEEP][i]} />
        </Pop>
      ))}
      <Pop d={0.85}>
        <g className={bob}>
          <path d="M250 24l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill={CREAM} />
        </g>
      </Pop>
    </>
  ),
  // maintenance: turning gears
  Wrench: (
    <>
      {[
        { cx: 130, cy: 118, r: 46, fill: CREAM, hub: TAN, reverse: false },
        { cx: 208, cy: 74, r: 30, fill: TAN, hub: CREAM, reverse: true },
        { cx: 212, cy: 158, r: 22, fill: TAUPE, hub: INK, reverse: true },
      ].map((g, i) => (
        <Pop key={g.cx + g.cy} d={i * 0.15}>
          <g className={`${spin} ${g.reverse ? "[animation-direction:reverse]" : ""}`}>
            <circle cx={g.cx} cy={g.cy} r={g.r} fill={g.fill} />
            {/* a thick dashed rim makes eight even teeth */}
            <circle cx={g.cx} cy={g.cy} r={g.r + 4} fill="none" stroke={g.fill} strokeWidth="12" pathLength="16" strokeDasharray="1 1" />
            <circle cx={g.cx} cy={g.cy} r={g.r * 0.34} fill={g.hub} />
          </g>
        </Pop>
      ))}
    </>
  ),
};

export function ServiceArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full overflow-visible" aria-hidden>
      <ellipse cx="160" cy="206" rx="100" ry="9" fill="#000" opacity="0.25" />
      {SCENES[name] ?? SCENES.Layers}
    </svg>
  );
}
