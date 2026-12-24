"use client";
import { useState } from "react";
import { start } from "@/lib/inhalt";

// Die Krone aus dem Logo, in ihre drei Zacken geteilt
const zacken = [
  "M-26 -76L-36 -124L-13 -108L-9 -76Z",
  "M-9 -76L-13 -108L0 -132L13 -108L9 -76Z",
  "M26 -76L36 -124L13 -108L9 -76Z",
];

/** Zacke oder Text berühren: Beides gehört sichtbar zusammen. */
export function Krone() {
  const [wahl, setWahl] = useState(0);
  const an = (i: number) => ({ onPointerEnter: () => setWahl(i), onClick: () => setWahl(i) });
  return (
    <div className="krone">
      <svg viewBox="-38 -138 76 62" aria-hidden="true">
        {zacken.map((d, i) => <path key={d} d={d} className={i === wahl ? "an" : undefined} {...an(i)} />)}
      </svg>
      <ul className="drei">
        {start.drei.map((s, i) => <li key={s.name} className={i === wahl ? "an" : undefined} {...an(i)}><h3>{s.name}</h3><p>{s.text}</p></li>)}
      </ul>
    </div>
  );
}
