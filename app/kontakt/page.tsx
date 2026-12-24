import type { Metadata } from "next";
import { Text, istPlatzhalter } from "@/components/Text";
import { kontakt as k, praxis as p } from "@/lib/inhalt";

export const metadata: Metadata = { title: "Kontakt" };

export default function Kontakt() {
  return (
    <div className="breite seite">
      <div className="mit-bild">
        <div>
          <h1>{k.titel}</h1>
          <p className="gross einleitung"><Text>{k.text}</Text></p>
        </div>
        <img className="bild" src="/bilder/gespraech.svg" width={1200} height={800} alt="" />
      </div>
      {p.buchungslink && <p><a className="knopf" href={p.buchungslink}>Termin online buchen</a></p>}
      <dl className="kontakt">
        <div><dt>E-Mail</dt><dd>{istPlatzhalter(p.email) ? <Text>{p.email}</Text> : <a href={`mailto:${p.email}`}>{p.email}</a>}</dd></div>
        <div><dt>Telefon</dt><dd>{istPlatzhalter(p.telefon) ? <Text>{p.telefon}</Text> : <a href={`tel:${p.telefon.replace(/[^\d+]/g, "")}`}>{p.telefon}</a>}</dd></div>
        <div><dt>Praxis</dt><dd><Text>{p.strasse}</Text><br /><Text>{p.ort}</Text></dd></div>
        <div><dt>Zeiten</dt><dd><Text>{p.zeiten}</Text></dd></div>
      </dl>
      <p className="hinweis">{k.hinweis}</p>
    </div>
  );
}
