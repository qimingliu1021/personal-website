"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Image from "next/image";
import SilverRiver from "./SilverRiver";
import ScaleNav from "./ScaleNav";
import { WORLD_COLORS, WorldLink } from "./WorldTransition";
import { posts } from "@/lib/posts";
import styles from "./MilkyWay.module.css";

const post = (slug) => posts.find((p) => p.slug === slug);

// Writing sits on the Lyra shore, building on the Aquila shore, with the
// Milky Way between them. Deneb marks the magpie bridge. Out on the far
// edges stand 织女 (Vega) and 牛郎 (Altair) on their own: the two sides of me.
const bodies = [
  { id: "emotion", kind: "writing", title: post("i-hate-cs-i-thank-cs").title, href: "/blog/i-hate-cs-i-thank-cs", star: "Rasalhague", designation: "α Oph", size: 0.85, ts: 2.9 },
  { id: "iching", kind: "writing", title: post("i-ching").title, href: "/blog/i-ching", star: "Sheliak", designation: "β Lyr", size: 1.3, ts: 3.6 },
  { id: "matches", kind: "writing", title: post("the-matches").title, href: "/blog/the-matches", star: "Mizar", designation: "ζ UMa", size: 0.95, ts: 3.1 },
  { id: "pomu", kind: "project", title: "Pomu", href: "https://pomu.io/", star: "Tarazed", designation: "γ Aql", time: "5/2024–5/2025", size: 1, ts: 3.9 },
  { id: "yiverse", kind: "project", title: "Yiverse", href: null, star: "Markab", designation: "α Peg", time: "6/2025–11/2025", size: 1, ts: 3.6 },
  { id: "naviya", kind: "project", title: "Naviya", href: "https://naviya.tech", star: "Navi", designation: "γ Cas", time: "11/2025–present", size: 1.05, ts: 4.2 },
];

// Real distances between neighbouring stars, in light years, worked out from
// each star's catalogue position and distance from Earth.
const LY = { "emotion-iching": "917", "iching-matches": "920", "pomu-yiverse": "323", "yiverse-naviya": "475" };

// Two compositions of the same sky. `star` is the body's position, `side` is
// which way its name reads (the name sits right beside the star).
const layouts = {
  wide: {
    w: 964, h: 800, k: 1,
    bodies: {
      emotion: { star: [351, 86], side: "left" },
      iching: { star: [372, 272], side: "left" },
      matches: { star: [121, 541], side: "right" },
      pomu: { star: [538, 155], side: "right" },
      yiverse: { star: [722, 396], side: "right" },
      naviya: { star: [498, 603], side: "right" },
    },
    earth: { at: [606, 738], r: 13 },
    deneb: [473, 371],
    polaris: [328, 601],
    lines: [
      [[372, 272], [398, 254], [411, 251]],
      [[458, 240], [478, 340], [473, 371]],
      [[426, 343], [478, 340], [518, 322]],
      [[722, 396], [657, 438], [680, 533], [761, 520], [722, 396]],
      [[100, 468], [113, 515], [121, 541], [124, 596], [133, 655], [122, 705], [161, 755], [183, 715], [133, 655]],
    ],
    dashed: [[[338, 601], [489, 603]]],
    // [from, to, label point, label side]
    spans: [
      ["emotion", "iching", [370, 179], "right"],
      ["iching", "matches", [254, 412], "right"],
      ["pomu", "yiverse", [640, 280], "right"],
      ["yiverse", "naviya", [602, 494], "left"],
    ],
    // 织女 and 牛郎: star, and where the label hangs from.
    pair: { zhinu: { star: [56, 214], label: [56, 238], side: "below" }, niulang: { star: [908, 214], label: [908, 238], side: "below" } },
    // How far the magpie bridge arcs away from the straight line between them.
    bridgeLift: -26,
  },
  narrow: {
    w: 400, h: 1000, k: 1.9,
    bodies: {
      emotion: { star: [34, 140], side: "right" },
      pomu: { star: [364, 236], side: "left" },
      iching: { star: [38, 338], side: "right" },
      yiverse: { star: [360, 482], side: "left" },
      matches: { star: [44, 640], side: "right" },
      naviya: { star: [352, 744], side: "left" },
    },
    earth: { at: [150, 900], r: 12 },
    deneb: [206, 410],
    polaris: null,
    lines: [
      [[38, 338], [52, 322], [60, 320]],
      [[194, 340], [204, 392], [206, 410]],
      [[176, 392], [204, 392], [230, 380]],
      [[360, 482], [388, 512], [374, 574], [330, 566], [360, 482]],
      [[30, 575], [38, 610], [44, 640], [46, 690], [52, 730], [44, 765], [70, 800], [84, 775], [52, 730]],
    ],
    dashed: [],
    spans: [
      ["emotion", "iching", [48, 239], "right"],
      ["iching", "matches", [54, 489], "right"],
      ["pomu", "yiverse", [350, 359], "left"],
      ["yiverse", "naviya", [346, 650], "left"],
    ],
    pair: { zhinu: { star: [26, 38], label: [48, 38], side: "right" }, niulang: { star: [374, 38], label: [352, 38], side: "left" } },
    bridgeLift: 110,
  },
};

// 织女 (the Weaver Girl, Vega) and 牛郎 (the Cowherd, Altair): the female and
// male sides of me, standing alone at either edge, 14.6 light years apart.
const pair = [
  { id: "zhinu", name: "织女", gloss: "Weaver Girl", star: "Vega", designation: "α Lyr", tone: "writing", other: "牛郎" },
  { id: "niulang", name: "牛郎", gloss: "Cowherd", star: "Altair", designation: "α Aql", tone: "project", other: "织女" },
];

// Tiny decorative sparkles in viewBox units, shared by both layouts as fractions.
const sparkles = [[0.07, 0.36], [0.18, 0.21], [0.32, 0.43], [0.26, 0.61], [0.4, 0.06], [0.69, 0.33], [0.83, 0.06], [0.93, 0.77], [0.88, 0.2], [0.61, 0.86], [0.73, 0.89], [0.2, 0.95], [0.53, 0.91], [0.96, 0.52], [0.04, 0.82]];

function starPath(R) {
  const r = R * 0.13;
  return `M0 ${-R} Q${r} ${-r} ${R} 0 Q${r} ${r} 0 ${R} Q${-r} ${r} ${-R} 0 Q${-r} ${-r} 0 ${-R}Z`;
}

function Star({ x, y, size, tone, sky, active, onEnter, onLeave, onClick, innerRef, flare = false }) {
  const R = 11 * size;
  return (
    <g
      ref={innerRef}
      transform={`translate(${x} ${y})`}
      className={clsx(styles.star, styles[tone], active && styles.active, onClick && styles.clickable, flare && styles.loverStar)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onClick}
      data-lovers={flare || undefined}
    >
      <circle r={R * 2.2} fill={`url(#glow-${tone}-${sky})`} className={styles.glow} />
      {flare && <><circle r={R * 1.1} className={styles.flare} /><circle r={R * 1.1} className={clsx(styles.flare, styles.flareLate)} /></>}
      <g className={styles.twinkle}>
        <path d={starPath(R)} className={styles.rays} />
        <path d={starPath(R * 0.55)} transform="rotate(45)" className={styles.raysThin} />
        <circle r={R * 0.16} className={styles.core} />
      </g>
      {onClick && <circle r={R * 1.8} fill="transparent" />}
    </g>
  );
}

// Two threads of light reach for each other across the river. When they meet,
// the magpies gather into a bridge between them.
function Bridge({ a, b, lift, state }) {
  const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + lift];
  const m = [(a[0] + 2 * c[0] + b[0]) / 4, (a[1] + 2 * c[1] + b[1]) / 4];
  const half = (p) => `M${p[0]} ${p[1]} Q${(p[0] + c[0]) / 2} ${(p[1] + c[1]) / 2} ${m[0]} ${m[1]}`;
  const at = (t) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * c[k] + t * t * b[k]);
  const birds = Array.from({ length: 17 }, (_, i) => (i + 1) / 18);
  return (
    <g className={clsx(styles.bridge, styles[state])}>
      <path d={half(a)} pathLength="1" className={clsx(styles.thread, styles.writing)} />
      <path d={half(b)} pathLength="1" className={clsx(styles.thread, styles.project)} />
      {birds.map((t) => {
        const [x, y] = at(t);
        const edge = Math.min(t, 1 - t);
        return <path key={t} d="M-3.6 -1.3Q-1.6 -0.6 0 1Q1.6 -0.6 3.6 -1.3" transform={`translate(${x} ${y})`} className={styles.magpie} style={{ "--d": `${1 + edge * 1.6}s` }} />;
      })}
      <circle cx={m[0]} cy={m[1]} r="3" className={styles.spark} />
    </g>
  );
}

function Earth({ x, y, r, sky, active, onEnter, onLeave, onClick, innerRef }) {
  return (
    <g transform={`translate(${x} ${y})`} className={clsx(styles.earth, active && styles.active)} onMouseEnter={onEnter} onMouseLeave={onLeave} onClick={onClick}>
      <circle r={r * 2.4} className={styles.earthHalo} />
      <circle r={r * 1.75} className={styles.earthOrbit} />
      <circle ref={innerRef} r={r} fill={`url(#earth-ocean-${sky})`} />
      <g clipPath={`url(#earth-clip-${sky})`} transform={`scale(${r / 10})`}>
        <g className={styles.earthSpin}>
          {[0, 1].map((n) => (
            <g key={n} transform={`translate(${n * 40} 0)`} fill="#8fc29a" opacity="0.85">
              <path d="M-14 -6Q-10 -9 -6 -6T-3 -1Q-6 3 -9 1T-14 -6Z" />
              <path d="M-4 3Q0 1 2 4T0 9Q-3 8 -4 3Z" />
              <path d="M4 -8Q9 -9 12 -5T9 0Q6 -2 4 -8Z" />
              <path d="M14 2Q18 1 20 4T17 8Q14 6 14 2Z" />
            </g>
          ))}
        </g>
        <ellipse rx="10" ry="3.2" fill="none" stroke="#e8f0ff" strokeWidth="0.35" opacity="0.35" />
        <path d="M0 -10V10" stroke="#e8f0ff" strokeWidth="0.35" opacity="0.25" />
      </g>
      <circle r={r} fill={`url(#earth-shade-${sky})`} />
      <circle r={r} fill="none" stroke="#bcd6ff" strokeWidth="0.8" opacity="0.6" />
      <circle r={r * 1.9} fill="transparent" />
    </g>
  );
}

function Sky({ layout, name, story, onStory, onClose, onReach }) {
  const [hover, setHover] = useState(null);
  const reaching = hover === "zhinu" || hover === "niulang";
  useEffect(() => { onReach?.(reaching); }, [reaching, onReach]);
  const refs = useRef({});
  const earthRef = useRef(null);
  const earthLinkRef = useRef(null);
  const { w, h } = layout;
  const pct = ([x, y]) => ({ "--x": (x / w) * 100, "--y": (y / h) * 100 });
  // Names sit right beside their stars, no connector lines.
  const beside = (b) => {
    const { star, side } = layout.bodies[b.id];
    return [star[0] + (side === "right" ? 1 : -1) * (11 * b.size + 7), star[1]];
  };
  const earthLabel = [layout.earth.at[0] + layout.earth.r * 1.75 + 6, layout.earth.at[1]];
  const { zhinu, niulang } = layout.pair;
  const meet = [(zhinu.star[0] + niulang.star[0]) / 2, (zhinu.star[1] + niulang.star[1]) / 2 + layout.bridgeLift / 2];

  return (
    <div className={clsx(styles.sky, styles[name], story && styles.storyOpen)} style={{ aspectRatio: `${w} / ${h}`, "--k": layout.k }}>
      <svg className={styles.chart} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <defs>
          <radialGradient id={`glow-writing-${name}`}><stop offset="0" stopColor="#a9c6ff" stopOpacity=".55" /><stop offset="1" stopColor="#a9c6ff" stopOpacity="0" /></radialGradient>
          <radialGradient id={`glow-project-${name}`}><stop offset="0" stopColor="#f4b866" stopOpacity=".5" /><stop offset="1" stopColor="#f4b866" stopOpacity="0" /></radialGradient>
          <radialGradient id={`earth-ocean-${name}`} cx=".35" cy=".35"><stop offset="0" stopColor="#5f9ee0" /><stop offset="1" stopColor="#1f4f8c" /></radialGradient>
          <radialGradient id={`earth-shade-${name}`} cx=".3" cy=".3" r=".9"><stop offset=".45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#050b18" stopOpacity=".75" /></radialGradient>
          <clipPath id={`earth-clip-${name}`}><circle r="10" /></clipPath>
        </defs>

        {sparkles.map(([fx, fy], i) => (
          <path key={i} d={starPath(i % 4 === 0 ? 4 : 2.6)} transform={`translate(${fx * w} ${fy * h})`} className={styles.sparkle} style={{ animationDelay: `${(i * 0.73) % 5}s` }} />
        ))}

        <g className={styles.lines}>
          {layout.lines.map((pts, i) => <polyline key={i} points={pts.map((p) => p.join(",")).join(" ")} />)}
          {layout.dashed.map((pts, i) => <polyline key={i} points={pts.map((p) => p.join(",")).join(" ")} className={styles.dashed} />)}
          {layout.spans.map(([a, b]) => {
            const [x1, y1] = layout.bodies[a].star;
            const [x2, y2] = layout.bodies[b].star;
            const len = Math.hypot(x2 - x1, y2 - y1);
            const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
            const ga = 20 * bodies.find((o) => o.id === a).size, gb = 20 * bodies.find((o) => o.id === b).size;
            return <line key={`${a}-${b}`} x1={x1 + ux * ga} y1={y1 + uy * ga} x2={x2 - ux * gb} y2={y2 - uy * gb} className={styles.span} />;
          })}
        </g>

        <Bridge a={layout.pair.zhinu.star} b={layout.pair.niulang.star} lift={layout.bridgeLift} state={story ? "met" : reaching ? "reach" : "idle"} />
        {pair.map((p) => {
          const [x, y] = layout.pair[p.id].star;
          return (
            <Star
              key={p.id} x={x} y={y} size={1.15} tone={p.tone} sky={name} flare
              active={reaching || story}
              onEnter={() => setHover(p.id)}
              onLeave={() => setHover(null)}
              onClick={onStory}
            />
          );
        })}

        <Star x={layout.deneb[0]} y={layout.deneb[1]} size={0.9} tone="project" sky={name} />
        {layout.polaris && <Star x={layout.polaris[0]} y={layout.polaris[1]} size={0.55} tone="writing" sky={name} />}

        {bodies.map((b) => {
          const { star } = layout.bodies[b.id];
          return (
            <Star
              key={b.id}
              x={star[0]} y={star[1]} size={b.size}
              tone={b.kind}
              sky={name}
              active={hover === b.id}
              innerRef={(el) => { refs.current[`${b.id}-star`] = el; }}
              onEnter={() => setHover(b.id)}
              onLeave={() => setHover(null)}
              onClick={b.href ? () => refs.current[b.id]?.click() : undefined}
            />
          );
        })}

        <Earth
          x={layout.earth.at[0]} y={layout.earth.at[1]} r={layout.earth.r}
          sky={name}
          innerRef={earthRef}
          active={hover === "earth"}
          onEnter={() => setHover("earth")}
          onLeave={() => setHover(null)}
          onClick={() => earthLinkRef.current?.click()}
        />
      </svg>

      <span className={clsx(styles.meetDistance, story && styles.shown)} style={pct(meet)} aria-hidden={!story}>
        14.6 light years
      </span>
      {story && <StoryCard onClose={onClose} at={pct(meet)} id={`qixi-title-${name}`} />}

      {layout.spans.map(([a, b, at, side]) => (
        <span key={`${a}-${b}`} className={clsx(styles.minorLabel, styles.distance, side === "left" && styles.toLeft)} style={pct(at)} aria-hidden="true">
          {LY[`${a}-${b}`]} ly
        </span>
      ))}
      {pair.map((p) => {
        const { label, side } = layout.pair[p.id];
        return (
          <button
            key={p.id}
            type="button"
            aria-haspopup="dialog"
            data-lovers
            aria-label={`${p.name}, the ${p.gloss} (${p.star}). Read the story of 牛郎 and 织女`}
            className={clsx(styles.lover, styles[p.tone], styles[side], (reaching || story) && styles.lit)}
            style={pct(label)}
            onClick={onStory}
            onMouseEnter={() => setHover(p.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(p.id)}
            onBlur={() => setHover(null)}
          >
            <span className={styles.loverName} lang="zh">{p.name}</span>
            <span className={styles.meta}>{p.star}<i>/</i><span className={styles.greek}>{p.designation.slice(0, 1)}</span>{p.designation.slice(1)}</span>
            <span className={styles.loverApart}>14.6 ly to <span lang="zh">{p.other}</span></span>
          </button>
        );
      })}
      <span className={clsx(styles.minorLabel, styles.toLeft)} style={pct([layout.deneb[0] - 22, layout.deneb[1]])} aria-hidden="true">Deneb</span>
      {layout.polaris && <span className={clsx(styles.minorLabel, styles.toLeft)} style={pct([layout.polaris[0] - 14, layout.polaris[1]])} aria-hidden="true">Polaris</span>}

      {bodies.map((b, i) => {
        const { side } = layout.bodies[b.id];
        const label = beside(b);
        const content = <>
          <span className={styles.meta}>
            {b.star}<i>/</i><span className={styles.greek}>{b.designation.slice(0, 1)}</span>{b.designation.slice(1)}
            {b.time && <span className={styles.time}><i>·</i><time>{b.time}</time></span>}
          </span>
          <span className={styles.title}>{b.title}</span>
        </>;
        const common = {
          className: clsx(styles.label, styles[b.kind], side === "left" ? styles.toLeft : styles.toRight, hover === b.id && styles.lit),
          style: { ...pct(label), "--ts": b.ts, "--i": i },
          onMouseEnter: () => setHover(b.id),
          onMouseLeave: () => setHover(null),
          onFocus: () => setHover(b.id),
          onBlur: () => setHover(null),
        };
        if (!b.href) return <span key={b.id} {...common}>{content}</span>;
        if (b.kind === "project") return <a key={b.id} {...common} ref={(el) => { refs.current[b.id] = el; }} href={b.href} target="_blank" rel="noopener noreferrer">{content}</a>;
        return (
          <WorldLink key={b.id} {...common} ref={(el) => { refs.current[b.id] = el; }} href={b.href} color="#16223b" toColor="#10172d" growRef={{ get current() { return refs.current[`${b.id}-star`]; } }}>
            {content}
          </WorldLink>
        );
      })}

      <WorldLink
        ref={earthLinkRef}
        href="/earth"
        grow
        growRef={earthRef}
        color="#2f5f93"
        toColor={WORLD_COLORS.earth}
        className={clsx(styles.label, styles.earthLabel, styles.toRight, hover === "earth" && styles.lit)}
        style={{ ...pct(earthLabel), "--ts": 2.4, "--i": 6 }}
        onMouseEnter={() => setHover("earth")}
        onMouseLeave={() => setHover(null)}
        onFocus={() => setHover("earth")}
        onBlur={() => setHover(null)}
      >
        <span className={styles.meta}>Sol III<i>/</i>you are here</span>
        <span className={styles.title}>Earth <em>— poem of city</em></span>
      </WorldLink>
    </div>
  );
}

// Opens just under the bridge, where the two meet.
function StoryCard({ onClose, at, id }) {
  const card = useRef(null);
  const close = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    close.current?.focus({ preventScroll: true });
    const onKey = (event) => { if (event.key === "Escape") onClose(); };
    const onPointer = (event) => {
      if (!card.current?.offsetParent) return;
      if (card.current.contains(event.target) || event.target.closest?.("[data-lovers]")) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [onClose]);
  return (
    <aside ref={card} role="dialog" aria-labelledby={id} className={styles.story} style={at}>
      <button ref={close} type="button" onClick={onClose} className={styles.storyClose} aria-label="Close the story">×</button>
      <p className={styles.storyMeta}>Qixi<i>/</i>7th night of the 7th month</p>
      <h2 id={id} className={styles.storyTitle}>The Cowherd and the Weaver Girl</h2>
      <p>
        The Weaver Girl wove the clouds for heaven; the Cowherd herded cattle on earth. They met, fell in love and married,
        until the Queen Mother of the West drew her hairpin across the sky, and a river of stars rose between them: the Milky Way.
      </p>
      <p>
        Since then Vega and Altair have shone on opposite shores. Once a year, on the seventh night of the seventh month,
        every magpie in the world flies up to make a bridge, and the two cross the river to meet.
      </p>
    </aside>
  );
}

export default function MilkyWay() {
  const [story, setStory] = useState(false);
  const [reaching, setReaching] = useState(false);
  const openStory = () => setStory(true);
  const closeStory = useRef(() => setStory(false)).current;
  return (
    <main className={styles.page}>
      {/* The Weaver Girl and the Cowherd, barely there behind their stars. */}
      <div className={clsx(styles.figures, reaching && styles.reaching, story && styles.together)} aria-hidden="true">
        <div className={clsx(styles.figure, styles.zhinuFigure)}>
          <Image src="/lovers/zhinu.webp" alt="" fill sizes="45vw" />
        </div>
        <div className={clsx(styles.figure, styles.niulangFigure)}>
          <Image src="/lovers/niulang.webp" alt="" fill sizes="45vw" />
        </div>
      </div>
      <SilverRiver className={styles.river} />
      <div className={styles.frame}>
        <header className={styles.topbar}>
          <WorldLink href="/" color={WORLD_COLORS.home} className={styles.home}>Qiming Liu</WorldLink>
          <span>A personal atlas<i>/</i>01</span>
        </header>

        <div className={styles.heading}>
          <h1>poem of <em>life</em></h1>
        </div>

        <div className={styles.shores}>
          <span>01<b aria-hidden="true">✦</b>Writing</span>
          <span className={styles.projectsShore}>02<b aria-hidden="true" />Projects</span>
        </div>

        <Sky layout={layouts.wide} name="wide" story={story} onStory={openStory} onClose={closeStory} onReach={setReaching} />
        <Sky layout={layouts.narrow} name="narrow" story={story} onStory={openStory} onClose={closeStory} onReach={setReaching} />

        <footer className={styles.footer}>
          <span>Galactic coordinates<i>/</i><span className={styles.greek}>b = 0°</span></span>
        </footer>
        <ScaleNav current="sky" tone="light" className={styles.scale} />
      </div>
    </main>
  );
}
