import Link from "next/link";
import { Buchen } from "@/components/Buchen";
import { Zacke } from "@/components/Granatapfel";
import { Programme } from "@/components/Programme";
import { Text } from "@/components/Text";
import { start, ueberMich } from "@/lib/inhalt";

export default function Start() {
  return (
    <>
      <section className="held">
        <div className="breite">
          <div className="held-text">
            <h1>{start.titel}</h1>
            <p className="gross"><Text>{start.text}</Text></p>
            <div className="reihe"><Buchen /><Link className="still" href="/angebot">Angebot und Preise</Link></div>
            <p><Text>{start.knopfText}</Text></p>
          </div>
          <img className="held-bild" src="/logo/aziza-symbol-3d.svg" width={260} height={300} alt="" />
        </div>
      </section>

      <section className="breite abschnitt">
        <h2>{start.kennenTitel}</h2>
        <ul className="kennen">{start.kennen.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="gross antwort">{start.kennenAntwort}</p>
      </section>

      <section className="zart">
        <div className="breite abschnitt">
          <h2>{start.mitnehmenTitel}</h2>
          <ul className="mitnehmen">
            {start.mitnehmen.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="breite abschnitt">
          <h2>{start.ablaufTitel}</h2>
          <ol className="ablauf">
            {start.ablauf.map((s) => <li key={s.name}><h3>{s.name}</h3><p><Text>{s.text}</Text></p></li>)}
          </ol>
        </div>
      </section>

      <section className="breite abschnitt person">
        <img className="bild" src="/bilder/portraet.svg" width={960} height={1200} alt="" />
        <div>
          <h2>{ueberMich.titel}</h2>
          {ueberMich.absaetze.slice(0, 2).map((a, i) => <p key={i} className={i ? "" : "gross"}><Text>{a}</Text></p>)}
          <p><Link href="/ueber-mich">Mehr über mich und meine Ausbildung</Link></p>
        </div>
      </section>

      <section className="breite abschnitt offen">
        <h2>{start.offenTitel}</h2>
        <p className="gross einleitung">{start.offenText}</p>
        <ul className="ablauf-liste">
          {start.offen.map((s) => <li key={s.name}><h3>{s.name}</h3><p><Text>{s.text}</Text></p></li>)}
        </ul>
      </section>

      <section className="breite abschnitt"><Programme /></section>

      <section className="zart">
        <div className="breite abschnitt sieben">
          <img className="bild" src="/bilder/sieben-kerne.svg" width={960} height={1200} alt="" />
          <div>
            <h2>{start.siebenTitel}</h2>
            <p className="gross einleitung">{start.siebenText}</p>
            <ol>
              {start.sieben.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="breite abschnitt">
        <div className="mit-bild">
          <div>
            <h2>{start.dreiTitel}</h2>
            <p className="gross einleitung">{start.dreiText}</p>
          </div>
          <img className="bild" src="/bilder/granatapfel.svg" width={1200} height={800} alt="" />
        </div>
        <ul className="drei">
          {start.drei.map((s) => <li key={s.name}><Zacke /><h3>{s.name}</h3><p>{s.text}</p></li>)}
        </ul>
      </section>

      <section className="breite abschnitt">
        <h2>{start.fuerWenTitel}</h2>
        <ul className="zeilen">
          {start.fuerWen.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
        </ul>
        <p className="hinweis nach">{start.fuerWenHinweis}</p>
      </section>

      <section className="breite abschnitt fragen">
        <h2>{start.fragenTitel}</h2>
        <div>
          {start.fragen.map((q) => (
            <details key={q.frage}><summary>{q.frage}</summary><p><Text>{q.antwort}</Text></p></details>
          ))}
        </div>
      </section>
    </>
  );
}
