import type { Metadata } from "next";
import { Text } from "@/components/Text";

export const metadata: Metadata = { title: "Datenschutz" };

export default function Datenschutz() {
  return (
    <div className="breite seite schmal">
      <h1>Datenschutz</h1>
      <p><Text>[Hier kommt die geprüfte Datenschutzerklärung hin. Sie hängt vom Land und von den eingesetzten Diensten ab: Hosting bei Vercel, Buchungstool, Statistik, E-Mail.]</Text></p>
    </div>
  );
}
