import type { Metadata } from "next";
import { Abschnitte } from "@/components/Abschnitte";
import { datenschutz, datenschutzEinleitung } from "@/lib/recht";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

export default function Datenschutz() {
  return (
    <div className="breite seite recht">
      <h1>Datenschutz</h1>
      <p className="gross">{datenschutzEinleitung}</p>
      <Abschnitte liste={datenschutz} />
    </div>
  );
}
