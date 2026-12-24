import type { Metadata } from "next";
import { Cinzel, Figtree } from "next/font/google";
import Link from "next/link";
import { ViewTransition } from "react";
import { Nav } from "@/components/Nav";
import { Buchen } from "@/components/Buchen";
import { Text } from "@/components/Text";
import { praxis } from "@/lib/inhalt";
import "./globals.css";

const titel = Cinzel({ subsets: ["latin"], variable: "--f-titel" });
const text = Figtree({ subsets: ["latin"], variable: "--f-text" });

export const metadata: Metadata = {
  title: { default: `${praxis.name} ${praxis.zusatz}`, template: `%s | ${praxis.name} ${praxis.zusatz}` },
  description: "Gesund von innen: Begleitung für Ihre Routine und Ihre Beziehung zum Essen.",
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
            <Link href="/" className="marke">
              <picture>
                <source media="(max-width: 48rem)" srcSet="/logo/aziza-symbol-flach.svg" width={260} height={300} />
                <img src="/logo/aziza-quer-3d.svg" width={752} height={300} alt={`${praxis.name} ${praxis.zusatz}, Startseite`} />
              </picture>
            </Link>
            <Nav />
          </div>
        </header>
        <main id="inhalt"><ViewTransition>{children}</ViewTransition></main>
        <footer className="fuss">
          <div className="breite">
            <div className="fuss-ruf">
              <h2>Was möchten Sie verändern?</h2>
              <Buchen />
            </div>
            <div className="fuss-unten">
              <img src="/logo/aziza-quer-rose.svg" width={752} height={300} alt="" />
              <p><Text>{`${praxis.person}, ${praxis.strasse}, ${praxis.ort}`}</Text></p>
              <p className="fuss-links"><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
