import clsx from "clsx";
import { WORLD_COLORS, WorldLink } from "./WorldTransition";

// The thread through the site: the empty outer universe, the galaxy I belong to,
// and the planet where I have lived. The Milky Way is always lit — it is home.
const worlds = [
  { id: "home", href: "/", name: "OUTER UNIVERSE", color: WORLD_COLORS.home, Icon: UniverseIcon },
  { id: "sky", href: "/milky-way", name: "MILKY WAY", color: WORLD_COLORS.sky, Icon: GalaxyIcon, home: true },
  { id: "earth", href: "/earth", name: "EARTH", color: "#2f5f93", toColor: WORLD_COLORS.earth, Icon: EarthIcon },
];

export default function ScaleNav({ current, tone = "dark", className }) {
  const light = tone === "light";
  return (
    <nav aria-label="Worlds" className={clsx("font-mono text-[9px] uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.26em]", light ? "text-[#f1e9d8]" : "text-[#1d2438]", className)}>
      <ol className="flex items-center justify-center">
        {worlds.map(({ id, href, name, color, toColor, Icon, home }, i) => {
          const here = id === current;
          const tint = home ? (light ? "text-[#dfb06c]" : "text-[#8a5a17]") : "";
          const body = <>
            <span className="relative inline-flex">
              <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
              {home && <span aria-hidden="true" className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-current motion-safe:animate-pulse" />}
            </span>
            <span className={clsx("whitespace-nowrap border-b pb-0.5", here ? "border-current" : "border-transparent")}>{name}</span>
          </>;
          return (
            <li key={id} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="mx-2 h-px w-4 bg-current opacity-25 sm:mx-8 sm:w-20" />}
              {here
                ? <span aria-current="page" className={clsx("flex items-center gap-1.5 sm:gap-3", tint || "opacity-95")}>{body}</span>
                : <WorldLink href={href} color={color} toColor={toColor} title={home ? "Where I belong right now" : undefined} className={clsx("flex items-center gap-1.5 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 sm:gap-3", tint || "opacity-55")}>{body}</WorldLink>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function UniverseIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" {...props}>
      <path d="M10 2.5L11.2 8.8L17.5 10L11.2 11.2L10 17.5L8.8 11.2L2.5 10L8.8 8.8Z" />
    </svg>
  );
}

function GalaxyIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" {...props}>
      <ellipse cx="10" cy="10" rx="8" ry="3.6" transform="rotate(-28 10 10)" />
      <path d="M5.5 11.5C6.5 6.5 13 6 13.5 9.2S9 13 8.2 10.4" transform="rotate(-28 10 10)" />
      <circle cx="10" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}

function EarthIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" {...props}>
      <circle cx="10" cy="10" r="7.5" />
      <ellipse cx="10" cy="10" rx="3.4" ry="7.5" />
      <path d="M2.8 7.5H17.2M2.8 12.5H17.2" />
    </svg>
  );
}
