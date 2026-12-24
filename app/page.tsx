import Link from "next/link";
import { Buchen } from "@/components/Buchen";
import { Teller } from "@/components/Teller";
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
          </div>
          <figure>
            <Teller />
            <figcaption>
              {start.teller.map((t) => <span key={t.name}><b>{t.anteil}</b> {t.name}</span>)}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="breite abschnitt">
        <h2>{start.schwerpunkteTitel}</h2>
        <ul className="schwerpunkte">
          {start.schwerpunkte.map((s, i) => (
            <li key={i}><h3><Text>{s.name}</Text></h3><p><Text>{s.text}</Text></p></li>
          ))}
        </ul>
      </section>

      <section className="gruen">
        <div className="breite abschnitt">
          <h2>{start.ablaufTitel}</h2>
          <ol className="ablauf">
            {start.ablauf.map((s) => <li key={s.name}><h3>{s.name}</h3><p><Text>{s.text}</Text></p></li>)}
          </ol>
        </div>
      </section>

      <section className="breite abschnitt person">
        <div className="foto"><Text>[Porträtfoto von Ihnen]</Text></div>
        <div>
          <h2>{ueberMich.titel}</h2>
          {ueberMich.absaetze.slice(0, 2).map((a, i) => <p key={i} className={i ? "" : "gross"}><Text>{a}</Text></p>)}
          <p><Link href="/ueber-mich">Mehr über mich und meine Ausbildung</Link></p>
        </div>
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
