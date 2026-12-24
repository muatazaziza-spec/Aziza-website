import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Buchen } from "@/components/Buchen";
import { Text } from "@/components/Text";
import { praxis } from "@/lib/inhalt";
import "./globals.css";

const titel = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-titel" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--f-text" });

export const metadata: Metadata = {
  title: { default: `${praxis.name} ${praxis.zusatz}`, template: `%s | ${praxis.name} ${praxis.zusatz}` },
  description: "Persönliche Ernährungsberatung, die zu Ihrem Alltag passt.",
  // Entwurf: Suchmaschinen aussperren. Vor dem Start diese Zeile entfernen.
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${titel.variable} ${text.variable}`}>
      <body>
        <a className="sprung" href="#inhalt">Zum Inhalt</a>
        <header className="kopf">
          <div className="breite">
            <Link href="/" className="marke">{praxis.name} <span>{praxis.zusatz}</span></Link>
            <Nav />
          </div>
        </header>
        <main id="inhalt">{children}</main>
        <footer className="fuss">
          <div className="breite">
            <div className="fuss-ruf">
              <h2>Fangen wir mit einem Gespräch an</h2>
              <Buchen />
            </div>
            <div className="fuss-unten">
              <p><Text>{`${praxis.person}, ${praxis.strasse}, ${praxis.ort}`}</Text></p>
              <p className="fuss-links"><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
