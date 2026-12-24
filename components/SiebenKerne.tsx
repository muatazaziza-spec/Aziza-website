"use client";
import { useState } from "react";
import { kern, lage, oeffnung } from "@/components/Granatapfel";
import { start } from "@/lib/inhalt";

const punkte = start.sieben;

/** Granatapfel zum Antippen: Jeder Kern steht für einen Grundsatz. */
export function SiebenKerne() {
  const [wahl, setWahl] = useState(0);
  return (
    <section className="szene" id="kerne">
      <div className="breite abschnitt szene-raster">
        <div className="s-kopf">
          <h2>{start.siebenTitel}</h2>
          <p className="gross einleitung">{start.siebenText}</p>
        </div>
        <div className="frucht">
          <svg viewBox="-96 -134 192 232" aria-hidden="true">
            <path className="f-koerper" d="M-24 -84L-36 -124L-13 -108L0 -132L13 -108L36 -124L24 -84C68 -74 94 -38 94 4C94 58 52 96 0 96C-52 96 -94 58 -94 4C-94 -38 -68 -74 -24 -84Z" />
            <path className="f-oeffnung" d={oeffnung} transform="translate(0 -6.75) scale(1.25)" />
          </svg>
          {punkte.map((p, i) => {
            const [x, y, w] = lage[i];
            return (
              <button key={p.name} type="button" aria-label={`${i + 1}: ${p.name}`} aria-pressed={i === wahl} onClick={() => setWahl(i)}
                style={{ left: `${((x * 1.25 + 96) / 192) * 100}%`, top: `${((y * 1.25 - 6.75 + 134) / 232) * 100}%` }}>
                <svg viewBox="-13 -16 26 32" aria-hidden="true"><path d={kern} transform={`rotate(${w})`} /><text y="7" textAnchor="middle">{i + 1}</text></svg>
              </button>
            );
          })}
        </div>
        <div className="s-text">
          <div className="karten" aria-live="polite">
            {punkte.map((p, i) => <div key={p.name} className={i === wahl ? "da" : undefined}><h3>{p.name}</h3><p>{p.text}</p></div>)}
          </div>
          <button className="knopf" type="button" onClick={() => setWahl((wahl + 1) % 7)}>{wahl === 6 ? "Von vorne" : "Nächster Kern"}</button>
        </div>
      </div>
    </section>
  );
}
