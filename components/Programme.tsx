import { start } from "@/lib/inhalt";
import { Text } from "./Text";

export function Programme() {
  return (
    <section className="programme">
      <h2>{start.programmeTitel}</h2>
      <p className="einleitung">{start.programmeText}</p>
      <ul>
        {start.programme.map((p) => (
          <li key={p.name}>
            <div className="broschuere">
              <img src={`/broschueren/${p.bild}-titel.webp`} alt={`Titelseite der Broschüre «${p.name}»`} width={640} height={908} loading="lazy" />
              <img src={`/broschueren/${p.bild}-innen.webp`} alt="" width={640} height={908} loading="lazy" />
            </div>
            <h3>{p.name}</h3>
            <p><Text>{p.text}</Text></p>
            <p>{p.phasen}</p>
            <p className="programm-preis"><Text>{p.preis}</Text></p>
          </li>
        ))}
      </ul>
    </section>
  );
}
