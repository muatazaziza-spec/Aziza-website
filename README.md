# Website Ernährungsberatung

Erster Entwurf mit Next.js, gedacht für Vercel.

- **Texte ändern:** `lib/inhalt.ts`. Alles in `[Klammern]` ist ein Platzhalter und wird auf der Seite markiert.
- **Rechtstexte:** `lib/recht.ts` (Impressum und Datenschutz, Schweiz). Bei jedem neuen Dienst anpassen.
- **Marke:** `brand/brandguide.pdf` und `brand/LOGO.md`. Die Logos in `public/logo` und `app/icon.svg` sind aus `LOGO.md` abgeleitet.
- **Konzept 3 und 7:** `brand/KONZEPT-3-7.md`
- **Offene Fragen:** `ENTSCHEIDE.md`
- **Lokal ansehen:** `npm install`, dann `npm run dev`

Vor dem Start: Platzhalter füllen, Impressum und Datenschutz prüfen lassen und in `app/layout.tsx` die Zeile `robots` entfernen (sie sperrt Suchmaschinen aus).
