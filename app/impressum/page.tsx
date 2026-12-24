import type { Metadata } from "next";
import { Text } from "@/components/Text";
import { praxis as p } from "@/lib/inhalt";

export const metadata: Metadata = { title: "Impressum" };

export default function Impressum() {
  return (
    <div className="breite seite schmal">
      <h1>Impressum</h1>
      <p><Text>{p.person}</Text><br /><Text>{p.titel}</Text><br /><Text>{p.strasse}</Text><br /><Text>{p.ort}</Text><br /><Text>{p.land}</Text></p>
      <p>E-Mail: <Text>{p.email}</Text><br />Telefon: <Text>{p.telefon}</Text></p>
      <p><Text>[Weitere Pflichtangaben je nach Land, zum Beispiel Rechtsform, Register- oder Steuernummer]</Text></p>
    </div>
  );
}
