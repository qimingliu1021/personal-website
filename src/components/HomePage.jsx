"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Signature from "../images/qiming-white.svg";
import { GalaxyCanvas, StarField } from "./Galaxy";
import ScaleNav from "./ScaleNav";
import { WORLD_COLORS, WorldLink } from "./WorldTransition";
import styles from "./HomePage.module.css";

// A few brighter stars, placed by hand so the emptiness stays deliberate.
const beacons = [[39, 28], [54, 57], [29, 70], [83, 21]];

export default function HomePage() {
  const core = useRef(null);
  const [diving, setDiving] = useState(false);

  return (
    <main className={clsx(styles.page, diving && styles.diving)}>
      <StarField className={styles.field} />
      {beacons.map(([x, y], i) => (
        <span key={i} aria-hidden="true" className={styles.beacon} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 1.7}s` }} />
      ))}

      <header className={styles.header}>
        <Image src={Signature} alt="Qiming" priority className={styles.signature} />
        <a href="mailto:qiming1021@outlook.com" className={styles.contact}>Contact <span aria-hidden="true">↗</span></a>
      </header>

      <section className={styles.hero}>
        <h1>A developer dreaming<br />of being an <em>artist.</em></h1>
        <p>From Korla to New York.</p>
      </section>

      <WorldLink
        href="/milky-way"
        grow
        growRef={core}
        color={WORLD_COLORS.sky}
        onClick={() => setDiving(true)}
        className={styles.gate}
        aria-label="Enter the Milky Way: writing and projects"
      >
        <span className={styles.galaxy}>
          <span className={styles.tilt}>
            <GalaxyCanvas className={styles.disk} />
          </span>
          <span ref={core} className={styles.core} />
          <span className={styles.here}>
            <span className={styles.ping} />
            <span className={styles.ping} />
          </span>
        </span>
        <svg className={styles.callout} viewBox="0 0 120 120" aria-hidden="true">
          <path d="M1 0V70L33 102H60" pathLength="1" />
        </svg>
        <span className={styles.label}>
          <span className={styles.labelMeta}>You are here</span>
          <span className={styles.labelTitle}>Enter the Milky Way <span aria-hidden="true">↗</span></span>
        </span>
      </WorldLink>

      <footer className={styles.footer}>
        <ScaleNav current="home" tone="light" />
      </footer>
    </main>
  );
}
