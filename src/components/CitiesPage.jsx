import styles from "./CitiesPage.module.css";

const shores = [
  {
    id: "china",
    label: "01 / The familiar shore",
    name: "China",
    native: "中国",
    cities: [
      {
        id: "korla", name: "Korla", native: "库尔勒", region: "Xinjiang, China", date: "–2018", element: "Earth",
        title: "An oasis at the edge of the desert.",
        description: "Sand dunes meet a green riverbank. Beyond the poplars, a modern city rises into the wide Xinjiang sky.",
      },
      {
        id: "beijing", name: "Beijing", native: "北京", region: "Beijing, China", date: "2018–2022", element: "Fire",
        title: "Four years in the capital.",
        description: "Undergrad among hutongs and ring roads, where old courtyards sit beside the new city.",
      },
    ],
  },
  {
    id: "usa",
    label: "02 / A widening horizon",
    name: "United States",
    cities: [
      {
        id: "berkeley", name: "Berkeley", region: "California, USA", date: "2022", element: "Wood",
        title: "Big ideas, with a view of the Bay.",
        description: "An exchange semester of fog on the hills, the Campanile above campus, and the Bay below.",
      },
      {
        id: "new-york", name: "New York", region: "New York, USA", date: "2023–", element: "Metal",
        title: "A new chapter at NYU.",
        description: "Graduate school in a city of steel and water, where every block moves a little faster.",
      },
    ],
  },
];

const RED = "#c8282b";

function Pin({ x, y }) {
  return <circle cx={x} cy={y} r="4.5" fill={RED} stroke="#f6ecd2" strokeWidth="1.5" />;
}

function KorlaMap() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <pattern id="korla-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#3f7a45" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="#ebb95b" />
      <path d="M0 0H200V36Q180 46 160 38T120 40T80 36T40 42T0 36Z" fill="#b8824e" />
      {[30, 52, 74, 96, 118, 140, 162, 184].map((x) => (
        <path key={x} d={`M${x - 7} 22L${x} 13L${x + 7} 22`} stroke="#6e4524" strokeWidth="1.3" fill="none" />
      ))}
      {[40, 70, 100].map((x) => (
        <path key={x} d={`M${x - 6} 34L${x} 27L${x + 6} 34`} stroke="#6e4524" strokeWidth="1.3" fill="none" />
      ))}
      <path d="M0 0H48Q52 8 40 12H0Z" fill="#3d6c8c" />
      <ellipse cx="100" cy="90" rx="50" ry="27" transform="rotate(14 100 90)" fill="#6fa45a" />
      <ellipse cx="100" cy="90" rx="50" ry="27" transform="rotate(14 100 90)" fill="url(#korla-dots)" />
      <path d="M44 8C38 30 40 56 62 72S130 100 200 142" stroke="#f3e6c4" strokeWidth="7" fill="none" />
      <path d="M44 8C38 30 40 56 62 72S130 100 200 142" stroke="#16786f" strokeWidth="4" fill="none" />
      {[134, 146, 158, 170, 182, 194].map((y, i) => (
        <path key={y} d={`M0 ${y}Q50 ${y - 4 + (i % 2) * 6} 100 ${y}T200 ${y}`} stroke="#c58e47" strokeWidth=".8" fill="none" />
      ))}
      {[[30, 150], [90, 154], [150, 166], [60, 180]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 8} ${y}Q${x} ${y - 6} ${x + 8} ${y}`} stroke="#b07636" strokeWidth="1.2" fill="none" />
      ))}
      <Pin x={92} y={92} />
    </svg>
  );
}

function BeijingMap() {
  return (
    <svg viewBox="0 0 220 180" aria-hidden="true">
      <path d="M0 12Q30 -4 60 8T120 8T180 8T220 8V172Q190 186 160 172T100 172T40 172T0 170Z" fill="#b51f24" />
      {[0, 1, 2, 3].map((i) => {
        const s = 140 - i * 32;
        return <rect key={i} x={110 - s / 2} y={92 - s / 2} width={s} height={s} rx={14 - i * 3} stroke="#e8706a" strokeWidth="1" fill="none" />;
      })}
      <line x1="110" y1="0" x2="110" y2="180" stroke="#f2c24f" strokeWidth="1.2" />
      <rect x="104" y="84" width="12" height="16" fill="#f2b53c" stroke="#f6dd8f" strokeWidth="1" />
    </svg>
  );
}

function BerkeleyMap() {
  return (
    <svg viewBox="0 0 150 200" aria-hidden="true">
      <rect width="150" height="200" fill="#4f8496" />
      <path d="M0 0H22Q34 40 18 70T30 120Q12 160 24 200H0Z" fill="#698b75" />
      <path d="M106 0H150V200H98Q112 150 102 100T106 0Z" fill="#4f8062" />
      {[116, 126, 136].map((x) => (
        <path key={x} d={`M${x} 0Q${x - 6} 60 ${x + 2} 110T${x - 4} 200`} stroke="#9cc3a1" strokeWidth=".7" fill="none" />
      ))}
      <path d="M0 62Q20 50 34 58" stroke="#a9c4c8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M2 86Q30 76 54 86T92 92" stroke="#a9c4c8" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M8 96Q30 92 46 98" stroke="#a9c4c8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <ellipse cx="60" cy="70" rx="6" ry="3" fill="#7da8a4" />
      <line x1="6" y1="74" x2="6" y2="98" stroke={RED} strokeWidth="2" />
      <line x1="40" y1="112" x2="98" y2="120" stroke="#f3e6c4" strokeWidth="1.5" />
      <Pin x={110} y={58} />
    </svg>
  );
}

function NewYorkMap() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <pattern id="ny-grid" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(29)">
          <path d="M0 0H5V5" stroke="#d9c27a" strokeWidth=".6" fill="none" />
        </pattern>
        <clipPath id="ny-clip"><circle cx="100" cy="100" r="96" /></clipPath>
      </defs>
      <circle cx="100" cy="100" r="98" fill="#bdcbc8" />
      <circle cx="100" cy="100" r="92" fill="#cdd9d5" stroke="#b9983f" strokeWidth="1.2" />
      <g clipPath="url(#ny-clip)">
        <path d="M140 18C150 30 130 80 108 120S70 178 62 182C56 176 72 130 96 88S132 22 140 18Z" fill="#f3e7bd" />
        <path d="M140 18C150 30 130 80 108 120S70 178 62 182C56 176 72 130 96 88S132 22 140 18Z" fill="url(#ny-grid)" />
        <path d="M144 8C130 50 104 110 54 196" stroke="#23332e" strokeWidth="1.3" fill="none" />
      </g>
      <rect x="104" y="58" width="9" height="28" transform="rotate(29 108 72)" fill="#4f7a64" />
      <Pin x={70} y={156} />
    </svg>
  );
}

const maps = { korla: KorlaMap, beijing: BeijingMap, berkeley: BerkeleyMap, "new-york": NewYorkMap };

function CityStop({ city, index }) {
  const Map = maps[city.id];
  return (
    <article className={`${styles.city} ${styles[city.id]}`} aria-labelledby={`${city.id}-heading`}>
      <div className={styles.cityMeta}><span>0{index} / {city.region}</span><span>{city.date}</span></div>
      <div className={styles.cityHeading}>
        <h3 id={`${city.id}-heading`}>{city.name}</h3>
        {city.native && <span lang="zh">{city.native}</span>}
      </div>
      <figure className={styles.mapRow}>
        <div className={styles.map}><Map /></div>
        <figcaption className={styles.element}>{city.element}</figcaption>
      </figure>
      <p className={styles.cityTitle}>{city.title}</p>
      <p className={styles.description}>{city.description}</p>
    </article>
  );
}

function Ocean() {
  return (
    <svg className={styles.ocean} viewBox="0 0 360 700" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="ocean-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <linearGradient id="ocean-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#203457" />
          <stop offset=".9" stopColor="#203457" />
          <stop offset="1" stopColor="#203457" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="shore-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" />
          <stop offset=".88" stopColor="#fffaf0" stopOpacity=".7" />
          <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
        </linearGradient>
        <filter id="shore-foam" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <path
        filter="url(#ocean-soft)"
        fill="url(#ocean-fade)"
        d="M140 10H225C250 40 285 50 300 85S285 160 300 220S350 330 345 420S330 560 335 700H10C0 600 25 520 30 440S50 320 75 270S110 160 115 100S130 30 140 10Z"
      />
      {/* White surf along both coasts: the shores the ocean lies between. */}
      <g filter="url(#shore-foam)" stroke="url(#shore-fade)" fill="none" strokeLinecap="round">
        <path d="M225 10C250 40 285 50 300 85S285 160 300 220S350 330 345 420S330 560 335 700" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        <path d="M10 700C0 600 25 520 30 440S50 320 75 270S110 160 115 100S130 30 140 10" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </g>
      <path d="M178 10V60L155 110L178 150V290L230 330V430L178 460V700" stroke="#8fa4c4" strokeWidth="1" strokeDasharray="3 4" fill="none" opacity=".7" />
      <path d="M68 290C110 180 220 170 300 360" stroke="#e9e3c8" strokeWidth="1.6" strokeDasharray="0.1 6" strokeLinecap="round" fill="none" />
      <circle cx="68" cy="290" r="4" fill="#f6efd2" />
      <circle cx="300" cy="360" r="4" fill="#f6efd2" />
      {[[206, 398, 1], [222, 404, 1.2], [236, 410, 1.5], [246, 414, 1.8], [256, 418, 2.1], [266, 428, 3]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#f6efd2" />
      ))}
      {[[100, 370], [75, 630], [240, 520], [235, 700]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y}q6 -5 12 0t12 0t12 0`} stroke="#8fa4c4" strokeWidth="1.2" fill="none" />
      ))}
    </svg>
  );
}

function Shore({ shore, offset }) {
  return (
    <div className={`${styles.shore} ${styles[shore.id]}`}>
      <div className={styles.shoreLabel}>
        <span>{shore.label}</span>
        <p>{shore.name}{shore.native && <span lang="zh">{shore.native}</span>}</p>
      </div>
      {shore.cities.map((city, i) => <CityStop key={city.id} city={city} index={offset + i} />)}
    </div>
  );
}

export default function CitiesPage() {
  return (
    <section aria-labelledby="cities-heading" className={styles.page}>
      <header className={styles.intro}>
        <div className={styles.introBody}>
          <h2 id="cities-heading" className={styles.title}>
            <svg className={styles.titleArc} viewBox="0 0 320 70" aria-hidden="true">
              <path d="M8 52C70 10 210 -4 300 34" stroke="#293c38" strokeWidth="1.3" strokeDasharray="0.1 5" strokeLinecap="round" fill="none" />
              <circle cx="8" cy="52" r="3.5" fill="none" stroke="#293c38" strokeWidth="1.3" />
              <circle cx="122" cy="17" r="3.5" fill="#293c38" />
              <circle cx="226" cy="15" r="3.5" fill="#293c38" />
              <path d="M306 30l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5-7.5-2.5 7.5-2.5z" fill={RED} />
            </svg>
            poem of <em>city</em>
          </h2>
          <span className={styles.readingDirection}>Follow the crossing ↓</span>
        </div>
      </header>

      <div className={styles.atlas}>
        <Shore shore={shores[0]} offset={1} />
        <div className={styles.crossing}><Ocean /></div>
        <Shore shore={shores[1]} offset={3} />
      </div>
    </section>
  );
}
