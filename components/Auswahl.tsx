"use client";
import { useState } from "react";
import { Buchen } from "@/components/Buchen";
import { start } from "@/lib/inhalt";

/** «Ich möchte …»: Wer ein Ziel antippt, sieht die passende Antwort. */
export function Auswahl() {
  const [offen, setOffen] = useState(0);
  return (
    <ul className="auswahl">
      {start.fuerWen.map((s, i) => (
        <li key={s.name} className={i === offen ? "gewaehlt" : undefined}>
          <button type="button" aria-expanded={i === offen} aria-controls={`ziel-${i}`} onClick={() => setOffen(i)}>{s.wunsch}</button>
          <div className="antwortfeld" id={`ziel-${i}`} inert={i !== offen}>
            <div><div className="antwort-innen"><h3>{s.name}</h3><p className="gross">{s.text}</p><Buchen /></div></div>
          </div>
        </li>
      ))}
    </ul>
  );
}
