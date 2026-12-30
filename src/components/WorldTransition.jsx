"use client";

import { createContext, forwardRef, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Each "world" has one color. Moving between worlds grows a circle of the
// destination color out of whatever was clicked (a porthole, the Earth, a star),
// then the new page fades in underneath as the circle dissolves.
export const WORLD_COLORS = {
  home: "#07090d",
  sky: "#0f1a2d",
  earth: "#f9d77c",
};

const EASE = [0.7, 0, 0.2, 1];
const Ctx = createContext(null);

export function WorldTransitionProvider({ children }) {
  const [trip, setTrip] = useState(null);
  const from = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();

  // Arrived: drop the overlay so AnimatePresence fades it out over the new page.
  useEffect(() => {
    if (trip && pathname !== from.current) setTrip(null);
  }, [pathname, trip]);

  const go = useCallback((href, { x, y, r0 = 0, color, toColor }) => {
    if (trip || href === pathname) return;
    from.current = pathname;
    router.prefetch(href);
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 4;
    setTrip({ href, x, y, r0, R, color, toColor: toColor || color });
  }, [trip, pathname, router]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <AnimatePresence>
        {trip && (
          <motion.div
            key="world-transition"
            aria-hidden="true"
            data-world-transition
            className="pointer-events-auto fixed inset-0 z-[100]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reduced ? 0.2 : 0.7, ease: "easeOut" } }}
          >
            <motion.div
              className="absolute inset-0"
              initial={reduced
                ? { opacity: 0, backgroundColor: trip.color }
                : { clipPath: `circle(${trip.r0}px at ${trip.x}px ${trip.y}px)`, backgroundColor: trip.color }}
              animate={reduced
                ? { opacity: 1, backgroundColor: trip.toColor }
                : { clipPath: `circle(${trip.R}px at ${trip.x}px ${trip.y}px)`, backgroundColor: [trip.color, trip.color, trip.toColor] }}
              transition={reduced
                ? { duration: 0.25 }
                : { duration: 1.05, ease: EASE, backgroundColor: { duration: 1.05, times: [0, 0.6, 1] } }}
              onAnimationComplete={() => router.push(trip.href)}
            />
            {!reduced && (
              // A hairline ring runs just ahead of the circle's edge.
              <motion.span
                className="absolute rounded-full border"
                style={{
                  left: trip.x - Math.max(trip.r0, 8),
                  top: trip.y - Math.max(trip.r0, 8),
                  width: Math.max(trip.r0, 8) * 2,
                  height: Math.max(trip.r0, 8) * 2,
                  borderColor: "rgba(239, 214, 160, 0.6)",
                }}
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: (trip.R * 1.15) / Math.max(trip.r0, 8), opacity: 0 }}
                transition={{ duration: 1.05, ease: EASE }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

export function useWorldNavigate() {
  return useContext(Ctx);
}

/**
 * A link into another world.
 * - `color` / `toColor`: the circle's color, optionally shifting as it grows.
 * - `grow`: start from the clicked element's own circle (its center and radius)
 *   instead of the pointer, so a porthole or planet appears to swell into the page.
 * - `growRef`: the element the circle starts from (defaults to the link itself).
 */
export const WorldLink = forwardRef(function WorldLink({ href, color = WORLD_COLORS.sky, toColor, grow = false, growRef, onClick, ...props }, ref) {
  const go = useContext(Ctx);
  return (
    <Link
      {...props}
      ref={ref}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !go) return;
        event.preventDefault();
        const rect = (growRef?.current || event.currentTarget).getBoundingClientRect();
        const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        const fromPointer = !grow && !growRef && event.clientX + event.clientY > 0;
        go(href, {
          x: fromPointer ? event.clientX : center.x,
          y: fromPointer ? event.clientY : center.y,
          r0: grow ? Math.min(rect.width, rect.height) / 2 : 0,
          color,
          toColor,
        });
      }}
    />
  );
});
