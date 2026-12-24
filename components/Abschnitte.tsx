import type { Abschnitt } from "@/lib/recht";
import { Text } from "./Text";

export function Abschnitte({ liste }: { liste: Abschnitt[] }) {
  return liste.map((a) => (
    <section key={a.titel}>
      <h2>{a.titel}</h2>
      {a.absaetze?.map((t) => <p key={t}><Text>{t}</Text></p>)}
      {a.liste && <ul>{a.liste.map((t) => <li key={t}><Text>{t}</Text></li>)}</ul>}
    </section>
  ));
}
