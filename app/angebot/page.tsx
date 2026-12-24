import type { Metadata } from "next";
import { Programme } from "@/components/Programme";
import { Text } from "@/components/Text";
import { angebot as a } from "@/lib/inhalt";

export const metadata: Metadata = { title: "Angebot und Preise" };

export default function Angebot() {
  return (
    <div className="breite seite">
      <h1>{a.titel}</h1>
      <p className="gross"><Text>{a.text}</Text></p>
      <img className="bild bild-breit" src="/bilder/tisch.svg" width={2400} height={800} alt="" />
      <ul className="preise">
        {a.leistungen.map((l) => (
          <li key={l.name}>
            <div><h2><Text>{l.name}</Text></h2><p><Text>{l.text}</Text></p></div>
            <p><Text>{l.dauer}</Text></p>
            <p className="preis"><Text>{l.preis}</Text></p>
          </li>
        ))}
      </ul>
      <Programme />
      <div className="zwei">
        <section><h2>{a.kasseTitel}</h2><p><Text>{a.kasse}</Text></p></section>
        <section><h2>{a.absageTitel}</h2><p><Text>{a.absage}</Text></p></section>
      </div>
    </div>
  );
}
