"use client";

import { motion, useReducedMotion } from "framer-motion";
import CitiesPage from "./CitiesPage";
import ScaleNav from "./ScaleNav";
import { WORLD_COLORS, WorldLink } from "./WorldTransition";

// Landing on Earth: the yellow of the cities page, reached from the blue planet.
export default function EarthPage() {
  const reduce = useReducedMotion();
  return (
    <main className="min-h-screen bg-[#f9d77c] text-[#1f3a33]">
      <header className="mx-auto flex max-w-[1100px] items-center justify-between px-4 pb-1 pt-[26px] font-mono text-[10px] uppercase tracking-[0.28em] sm:px-[5%]">
        <WorldLink href="/milky-way" color={WORLD_COLORS.sky} className="group flex items-center gap-3 opacity-75 transition-opacity hover:opacity-100 focus-visible:opacity-100">
          <span aria-hidden="true" className="relative inline-block h-3 w-3 rounded-full border border-current">
            <span className="absolute inset-[3px] rounded-full bg-current transition-transform duration-500 group-hover:scale-0" />
          </span>
          Back to the Milky Way
        </WorldLink>
        <WorldLink href="/" color={WORLD_COLORS.home} className="opacity-75 transition-opacity hover:opacity-100 focus-visible:opacity-100">Qiming Liu</WorldLink>
      </header>
      <motion.div initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
        <CitiesPage />
      </motion.div>
      <footer className="mx-auto max-w-[1100px] border-t border-[#1f3a33]/15 px-4 pb-8 pt-5 sm:px-[5%]">
        <ScaleNav current="earth" />
      </footer>
    </main>
  );
}
