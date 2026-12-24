"use client";
import { useEffect, useRef, useState } from "react";
import { kern } from "@/components/Granatapfel";
import { start } from "@/lib/inhalt";

// Lage der sieben Kerne in der Hand: x, y, Drehung
const lage = [[238.4, 217.2, 0], [219.2, 200.4, 20], [262.4, 200.4, 15], [240.8, 195.6, -10], [209.6, 178.8, -15], [252.8, 177.6, 0], [231.2, 169.2, 10]];

/** Beim Scrollen fällt zu jedem Grundsatz ein Kern in die Hand. Ohne JavaScript sind alle sieben zu sehen. */
export function SiebenKerne() {
  const liste = useRef<HTMLOListElement>(null);
  const [zahl, setZahl] = useState(7);
  const [bereit, setBereit] = useState(false);

  useEffect(() => {
    const punkte = [...liste.current!.children];
    let bild = 0;
    const messen = () => {
      bild = 0;
      const linie = innerHeight * (innerWidth > 768 ? 0.6 : 0.42);
      setZahl(punkte.filter((p) => p.getBoundingClientRect().top < linie).length);
      setBereit(true);
    };
    const planen = () => { bild ||= requestAnimationFrame(messen); };
    planen();
    addEventListener("scroll", planen, { passive: true });
    addEventListener("resize", planen);
    return () => {
      cancelAnimationFrame(bild);
      removeEventListener("scroll", planen);
      removeEventListener("resize", planen);
    };
  }, []);

  return (
    <section className="szene">
      <div className="breite szene-raster">
        <div className="szene-text">
          <h2>{start.siebenTitel}</h2>
          <p className="gross einleitung">{start.siebenText}</p>
          <ol ref={liste}>
            {start.sieben.map((s, i) => (
              <li key={s.name} className={bereit && i !== Math.max(zahl - 1, 0) ? "leise" : undefined}><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
        <svg className="hand" viewBox="0 0 240 262" aria-hidden="true">
          <g transform="translate(-125 -25)">
            <path transform="translate(248 150) scale(1.5)" d="M-60 52Q-62 10 -40 2Q-34 -40 -26 -42Q-17 -42 -18 -6Q-14 -56 -4 -56Q6 -56 4 -6Q12 -50 21 -48Q30 -46 23 0Q34 -32 42 -28Q49 -24 40 10Q36 52 20 60V110H-36V62Q-52 60 -60 52Z" fill="#e3b896" />
            {lage.map(([x, y, w], i) => (
              <g key={i} className={i < zahl ? "h-kern" : "h-kern h-oben"}>
                <path d={kern} fill="#8e1f3b" transform={`translate(${x} ${y}) rotate(${w}) scale(.8)`} />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}
