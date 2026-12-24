import type { Metadata } from "next";
import { Abschnitte } from "@/components/Abschnitte";
import { Text } from "@/components/Text";
import { praxis as p } from "@/lib/inhalt";
import { impressum } from "@/lib/recht";

export const metadata: Metadata = { title: "Impressum" };

export default function Impressum() {
  return (
    <div className="breite seite recht">
      <h1>Impressum</h1>
      <p>
        {p.name} {p.zusatz}<br />
        <Text>{p.person}</Text><br />
        <Text>{p.strasse}</Text><br />
        <Text>{p.ort}</Text><br />
        <Text>{p.land}</Text>
      </p>
      <p>E-Mail: <Text>{p.email}</Text><br />Telefon: <Text>{p.telefon}</Text></p>
      <Abschnitte liste={impressum} />
    </div>
  );
}
