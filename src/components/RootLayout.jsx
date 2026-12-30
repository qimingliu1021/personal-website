"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { NightSky } from "./TransitionAtmosphere";
import { WORLD_COLORS, WorldLink, WorldTransitionProvider } from "./WorldTransition";

// Articles are read inside the night sky they were chosen from.
function BlogShell({ children }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative isolate min-h-screen bg-[#10172d] text-[#f6efd9]">
      <div className="pointer-events-none fixed inset-0 -z-10"><NightSky /></div>
      <header className="mx-auto flex max-w-[1060px] justify-between border-b border-[#efe6d2]/15 px-4 pb-3.5 pt-[26px] font-mono text-[10px] uppercase tracking-[0.3em] text-[#efe6d2]/70 sm:px-12">
        <WorldLink href="/" color={WORLD_COLORS.home} className="transition-colors hover:text-[#dfb06c]">Qiming Liu</WorldLink>
        <WorldLink href="/milky-way" color={WORLD_COLORS.sky} className="transition-colors hover:text-[#dfb06c]">← The Milky Way</WorldLink>
      </header>
      <motion.div className="relative z-10" initial={{ opacity: 0, y: reduce ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function RootLayout({ children }) {
  const pathname = usePathname();
  return (
    <WorldTransitionProvider>
      {pathname.startsWith("/blog") ? <BlogShell>{children}</BlogShell> : children}
    </WorldTransitionProvider>
  );
}
