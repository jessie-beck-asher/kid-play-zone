import React from "react";

// jungle foliage: flat storybook silhouettes, each drawn pointing up with
// its stem base at (0, 0) inside a shared viewBox, then rotated into place
const LEAF_VIEWBOX = "-85 -160 170 170";

const r1 = (n) => Math.round(n * 10) / 10;

// feathery fern frond: pairs of tapered leaflets along a central stem,
// widest at the base and shrinking toward a pointed tip
const FROND_LEAFLETS = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8;
  return {
    y: -14 - 116 * t,
    len: 46 * (1 - 0.68 * t) * (i === 0 ? 0.9 : 1),
  };
});

function leafletPath(side, { y, len }) {
  const x = side * len;
  const rise = len * 0.6;
  return [
    `M0 ${r1(y)}`,
    `C${r1(x * 0.35)} ${r1(y - rise * 0.45)} ${r1(x * 0.8)} ${r1(y - rise * 0.9)} ${r1(x)} ${r1(y - rise)}`,
    `C${r1(x * 0.7)} ${r1(y - rise * 0.35)} ${r1(x * 0.3)} ${r1(y + 3)} 0 ${r1(y + 6)}`,
    "Z",
  ].join(" ");
}

function FernFrond({ color }) {
  return (
    <g fill={color}>
      <path
        d="M0 6 C2 -40 -2 -100 0 -146"
        stroke={color}
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
      />
      {FROND_LEAFLETS.map((leaflet, i) => (
        <g key={i}>
          <path d={leafletPath(1, leaflet)} />
          <path d={leafletPath(-1, leaflet)} />
        </g>
      ))}
      <path d="M0 -128 C5 -137 4 -148 0 -153 C-4 -148 -5 -137 0 -128 Z" />
    </g>
  );
}

// fan palm: slender pointed fingers radiating from the stem base
const PALM_ANGLES = [-66, -44, -22, 0, 22, 44, 66];

function fingerPath(angle) {
  const len = 130 * (0.5 + 0.5 * Math.cos((angle * Math.PI) / 180));
  const w = len * 0.17;
  return [
    "M0 0",
    `C${r1(w)} ${r1(-len * 0.3)} ${r1(w * 0.9)} ${r1(-len * 0.78)} 0 ${r1(-len)}`,
    `C${r1(-w * 0.9)} ${r1(-len * 0.78)} ${r1(-w)} ${r1(-len * 0.3)} 0 0`,
    "Z",
  ].join(" ");
}

function FanPalm({ color }) {
  return (
    <g fill={color}>
      {PALM_ANGLES.map((a) => (
        <path key={a} transform={`rotate(${a})`} d={fingerPath(a)} />
      ))}
    </g>
  );
}

// layered greens, back to front - dark silhouettes behind, bright in front
const DEEP = "#1d4c2a";
const DARK = "#256232";
const MID = "#2e763a";
const MID2 = "#388a43";
const LEAF = "#429e4b";
const BRIGHT = "#4db354";

// x/y is the stem base in % of the hero; rot fans each leaf inward so the
// frame feels like peering through an opening in the jungle. Leaves marked
// desktop-only are hidden on small screens to keep mobile breathable.
const JUNGLE = [
  // back layer
  { type: "frond", x: 3, y: -2, rot: 205, sz: 1.9, color: DEEP },
  {
    type: "frond",
    x: 17,
    y: -4,
    rot: 186,
    sz: 1.7,
    color: DARK,
    desktop: true,
  },
  {
    type: "frond",
    x: 34,
    y: -5,
    rot: 172,
    sz: 1.8,
    color: DEEP,
    desktop: true,
  },
  { type: "frond", x: 52, y: -6, rot: 191, sz: 1.6, color: DARK },
  {
    type: "frond",
    x: 69,
    y: -4,
    rot: 168,
    sz: 1.8,
    color: DEEP,
    desktop: true,
  },
  {
    type: "frond",
    x: 85,
    y: -3,
    rot: 183,
    sz: 1.7,
    color: DARK,
    desktop: true,
  },
  { type: "frond", x: 97, y: -2, rot: 158, sz: 1.9, color: DEEP },
  { type: "palm", x: -2, y: 30, rot: 104, sz: 1.6, color: DARK, desktop: true },
  { type: "frond", x: -3, y: 58, rot: 82, sz: 1.8, color: DEEP },
  {
    type: "frond",
    x: 103,
    y: 30,
    rot: 256,
    sz: 1.8,
    color: DARK,
    desktop: true,
  },
  { type: "palm", x: 102, y: 58, rot: 278, sz: 1.6, color: DEEP },
  { type: "frond", x: 5, y: 103, rot: 24, sz: 1.9, color: DARK },
  {
    type: "frond",
    x: 30,
    y: 105,
    rot: 352,
    sz: 1.7,
    color: DEEP,
    desktop: true,
  },
  { type: "frond", x: 56, y: 106, rot: 9, sz: 1.7, color: DARK, desktop: true },
  {
    type: "frond",
    x: 80,
    y: 104,
    rot: 342,
    sz: 1.8,
    color: DEEP,
    desktop: true,
  },
  { type: "frond", x: 96, y: 102, rot: 332, sz: 1.9, color: DARK },
  // mid layer
  { type: "palm", x: 10, y: 0, rot: 197, sz: 1.4, color: MID },
  {
    type: "frond",
    x: 44,
    y: -2,
    rot: 181,
    sz: 1.3,
    color: MID2,
    desktop: true,
  },
  { type: "palm", x: 74, y: -1, rot: 175, sz: 1.4, color: MID },
  { type: "frond", x: -2, y: 82, rot: 60, sz: 1.45, color: MID2 },
  { type: "frond", x: 102, y: 84, rot: 300, sz: 1.45, color: MID },
  { type: "palm", x: 20, y: 103, rot: 14, sz: 1.5, color: MID2 },
  { type: "palm", x: 68, y: 104, rot: 348, sz: 1.45, color: MID },
  { type: "frond", x: 91, y: 0, rot: 169, sz: 1.3, color: MID2, desktop: true },
  // front layer
  { type: "frond", x: 2, y: 2, rot: 213, sz: 1.2, color: BRIGHT },
  { type: "palm", x: 96, y: 1, rot: 150, sz: 1.25, color: LEAF },
  { type: "frond", x: 12, y: 101, rot: 31, sz: 1.3, color: BRIGHT },
  { type: "frond", x: 88, y: 102, rot: 326, sz: 1.3, color: LEAF },
  {
    type: "palm",
    x: 44,
    y: 106,
    rot: 3,
    sz: 1.25,
    color: BRIGHT,
    desktop: true,
  },
  {
    type: "frond",
    x: 61,
    y: -3,
    rot: 188,
    sz: 1.15,
    color: LEAF,
    desktop: true,
  },
];

const JungleFrame = React.memo(() => {
  return (
    <div className="hero__jungle" aria-hidden="true">
      {JUNGLE.map((leaf, i) => {
        const Shape = leaf.type === "palm" ? FanPalm : FernFrond;
        return (
          <svg
            key={i}
            className={`fern-el${leaf.desktop ? " fern-el--desktop" : ""}`}
            viewBox={LEAF_VIEWBOX}
            style={{
              left: `${leaf.x}%`,
              top: `${leaf.y}%`,
              "--sz": leaf.sz,
              "--rot": `${leaf.rot}deg`,
              "--dur": `${(8 + ((i * 37) % 50) / 10).toFixed(1)}s`,
              "--delay": `${(-((i * 13) % 90) / 10).toFixed(1)}s`,
            }}
          >
            <Shape color={leaf.color} />
          </svg>
        );
      })}
    </div>
  );
});

// Full-bleed jungle scene: animated fern/palm frame, drifting fireflies,
// and the main headline + CTAs.
export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* jungle frame - ferns peering in from every edge */}
      <JungleFrame />

      {/* fireflies */}
      <div className="hero__fireflies" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className={`firefly firefly--${i + 1}`} />
        ))}
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">Orenhall &amp; Vespara, MO</p>
        <h1 className="hero__title">
          Where little
          <span className="hero__title-word">
            explorers
            <svg
              className="hero__underline"
              viewBox="0 0 220 14"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 10 Q60 2 110 8 T216 6"
                stroke="var(--sunny)"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="hero__title-bottom">run wild.</span>
        </h1>
        <p className="hero__sub">
          Swing through the canopy, race down the slides, and roar a little. Two
          Southeast Missouri jungles, unlimited playtime at both.
        </p>
        <div className="hero__ctas">
          <a href="#pricing" className="btn btn--primary btn--lg">
            Come Play - $10
          </a>
          <a href="#/book-party" className="btn btn--ghost btn--lg">
            Book a Birthday{" "}
            <svg
              viewBox="0 0 100 100"
              width="1.5em"
              height="1.5em"
              fill="#fff"
              aria-hidden="true"
            >
              <path d="m90.516 86.453h-0.9375v-23.75c3.1094-1.5312 5.0781-4.3438 5.0781-7.4375v-11.297c0-4.5469-3.6875-8.2344-8.2344-8.2344h-10.406v-14.547c0-1.25-1.0156-2.2812-2.2812-2.2812h-4.4375c-1.25 0-2.2812 1.0156-2.2812 2.2812v14.547h-12.5v-14.547c0-1.25-1.0156-2.2812-2.2812-2.2812h-4.4375c-1.25 0-2.2812 1.0156-2.2812 2.2812v14.547h-12.625v-14.547c0-1.25-1.0156-2.2812-2.2812-2.2812h-4.4375c-1.25 0-2.2812 1.0156-2.2812 2.2812v14.547h-10.078c-4.5312 0-8.2188 3.6875-8.2188 8.2344v10.953c-0.015625 0.10938-0.015625 0.21875-0.015625 0.32812 0 3.0469 1.8281 5.75 4.8125 7.2969v23.875h-0.90625c-2.6562 0.03125-4.7969 2.1719-4.7969 4.8281s2.1562 4.7969 4.7969 4.7969h81.047c2.6406 0 4.7969-2.1562 4.7969-4.7969s-2.1562-4.7969-4.8125-4.7969zm-77-22.797c0.1875 0.03125 0.375 0.046875 0.5625 0.078125 0.17188 0.015625 0.34375 0.0625 0.51562 0.078125 0.375 0.03125 0.75 0.046875 1.1406 0.046875 3.6094 0 6.7969-1.6094 8.5938-4.0156 1.7969 2.4062 4.9844 4.0156 8.5938 4.0156s6.7969-1.6094 8.5938-4.0156c1.7969 2.4062 4.9844 4.0156 8.5938 4.0156s6.7969-1.6094 8.5938-4.0156c1.7969 2.4062 4.9844 4.0156 8.5938 4.0156 3.625 0 6.8125-1.6094 8.6094-4.0156 1.7969 2.4062 4.9844 4.0156 8.5938 4.0156 0.60938 0 1.2344-0.0625 1.8281-0.14062 0.03125 0 0.078125 0 0.125-0.015625v22.734h-72.938zm56.656-41.609h2.7344v13.703h-2.7344zm-21.484 0h2.7344v13.703h-2.7344zm-21.609 0h2.7344v13.703h-2.7344zm-18.391 33.297c0.015625-0.09375 0.03125-0.20312 0.03125-0.29688v-11.062c0-2.8125 2.2812-5.1094 5.0938-5.1094h72.625c2.8125 0 5.1094 2.2969 5.1094 5.1094v11.297c0 2.0938-1.5938 4.0469-4.0469 4.9531-0.90625 0.32828-1.9375 0.51562-2.9844 0.51562-3.875 0-7.0312-2.4531-7.0312-5.4688 0-0.85938-0.70312-1.5625-1.5625-1.5625s-1.5625 0.70312-1.5625 1.5625c0 3.0156-3.1562 5.4688-7.0469 5.4688-3.875 0-7.0312-2.4531-7.0312-5.4688 0-0.85938-0.70312-1.5625-1.5625-1.5625s-1.5625 0.70312-1.5625 1.5625c0 3.0156-3.1562 5.4688-7.0312 5.4688s-7.0312-2.4531-7.0312-5.4688c0-0.85938-0.70312-1.5625-1.5625-1.5625s-1.5625 0.70312-1.5625 1.5625c0 3.0156-3.1562 5.4688-7.0312 5.4688s-7.0312-2.4531-7.0312-5.4688c0-0.85938-0.70312-1.5625-1.5625-1.5625s-1.5625 0.70312-1.5625 1.5625c0 3.0156-3.1562 5.4688-7.0312 5.4688-1.1406 0-2.2188-0.20312-3.2031-0.60938-2.375-0.95312-3.8438-2.8125-3.8594-4.7969zm81.828 37.562h-81.031c-0.92188 0-1.6719-0.75-1.6719-1.6562s0.75-1.6719 1.6719-1.6719h81.047c0.92188 0 1.6719 0.75 1.6719 1.6719s-0.76562 1.6562-1.6875 1.6562z" />
              <path d="m28.438 17.5c2.8281 0 5.1406-2.2969 5.1406-5.125 0-2.2969-2.9688-6.5469-3.875-7.7969-0.59375-0.8125-1.9375-0.8125-2.5312 0-0.90625 1.25-3.875 5.5-3.875 7.7969 0.015625 2.8281 2.3125 5.125 5.1406 5.125zm0-9.2344c1.1562 1.8281 2.0156 3.5156 2.0156 4.0938 0 1.1094-0.90625 2-2.0156 2s-2.0156-0.90625-2.0156-2c0.015625-0.57812 0.85938-2.2656 2.0156-4.0938z" />
              <path d="m50.047 17.5c2.8281 0 5.1406-2.2969 5.1406-5.125 0-2.2969-2.9688-6.5469-3.875-7.7969-0.59375-0.8125-1.9375-0.8125-2.5312 0-0.90625 1.25-3.875 5.5-3.875 7.7969 0.015625 2.8281 2.3125 5.125 5.1406 5.125zm0-9.2344c1.1562 1.8281 2.0156 3.5156 2.0156 4.0938 0 1.1094-0.90625 2-2.0156 2s-2.0156-0.90625-2.0156-2c0.015625-0.57812 0.85938-2.2656 2.0156-4.0938z" />
              <path d="m71.531 17.5c2.8281 0 5.1406-2.2969 5.1406-5.125 0-2.2969-2.9688-6.5469-3.875-7.7969-0.59375-0.8125-1.9375-0.8125-2.5312 0-0.90625 1.25-3.875 5.5-3.875 7.7969 0.015625 2.8281 2.3125 5.125 5.1406 5.125zm0-9.2344c1.1562 1.8281 2.0156 3.5156 2.0156 4.0938 0 1.1094-0.90625 2-2.0156 2s-2-0.89062-2-2c0-0.57812 0.84375-2.2656 2-4.0938z" />
            </svg>
          </a>
        </div>
        <ul className="hero__badges">
          <li>2 locations</li>
          <li>Grip socks required</li>
          <li>Cleaned daily</li>
          <li>Adults always free</li>
        </ul>
      </div>
    </section>
  );
}
