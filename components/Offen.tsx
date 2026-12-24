import { Text } from "@/components/Text";
import { start } from "@/lib/inhalt";

/** Erklärt offen, dass Aziza in Ausbildung ist, und was das für Kundinnen und Kunden bedeutet. */
export function Offen() {
  return (
    <section className="breite abschnitt">
      <h2>{start.offenTitel}</h2>
      <p className="gross einleitung">{start.offenText}</p>
      <ul className="mitnehmen">
        {start.offen.map((s) => <li key={s.name}><h3>{s.name}</h3><p><Text>{s.text}</Text></p></li>)}
      </ul>
    </section>
  );
}
