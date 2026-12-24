// Alle Texte der Website stehen hier.
// Alles in [eckigen Klammern] ist ein Platzhalter und wird auf der Seite markiert.
// Klammern samt Inhalt durch den echten Text ersetzen, dann verschwindet die Markierung.

export const praxis = {
  name: "Aziza",
  zusatz: "Ernährungsberatung",
  person: "[Vor- und Nachname]",
  titel: "[Berufstitel laut Diplom]",
  strasse: "[Strasse und Nummer]",
  ort: "[PLZ und Ort]",
  land: "Schweiz",
  email: "[E-Mail-Adresse]",
  telefon: "[Telefonnummer]",
  zeiten: "[Beratungszeiten]",
  // Link zum Buchungstool, zum Beispiel "https://...". Leer = Knopf führt zur Kontaktseite.
  buchungslink: "",
};

export const start = {
  titel: "Essen, das zu Ihrem Alltag passt",
  text: "Persönliche Ernährungsberatung bei [Schwerpunkt 1], [Schwerpunkt 2] und [Schwerpunkt 3]. Vor Ort in [Ort] oder online.",
  schwerpunkteTitel: "Womit Sie zu mir kommen können",
  schwerpunkte: [
    { name: "[Schwerpunkt 1]", text: "[Zwei Sätze: Welche Situation kennt die Person, und wobei helfen Sie?]" },
    { name: "[Schwerpunkt 2]", text: "[Zwei Sätze: Welche Situation kennt die Person, und wobei helfen Sie?]" },
    { name: "[Schwerpunkt 3]", text: "[Zwei Sätze: Welche Situation kennt die Person, und wobei helfen Sie?]" },
  ],
  ablaufTitel: "So läuft die Beratung ab",
  ablauf: [
    { name: "Erstgespräch", text: "Wir sprechen über Ihr Anliegen, Ihren Alltag und Ihre Essgewohnheiten. Dauer: [Minuten]." },
    { name: "Ihr Plan", text: "Sie erhalten konkrete Schritte, die zu Ihrem Tagesablauf und Ihrem Geschmack passen." },
    { name: "Folgetermine", text: "Wir schauen, was funktioniert hat, und passen den Plan an. Üblicher Abstand: [Wochen]." },
  ],
  fragenTitel: "Häufige Fragen",
  fragen: [
    { frage: "Übernimmt die Krankenkasse die Kosten?", antwort: "Die Grundversicherung beteiligt sich bei bestimmten Diagnosen, wenn eine ärztliche Verordnung vorliegt und die Fachperson zugelassen ist. Franchise und Selbstbehalt gelten auch hier. [Ihre Zulassung zur Grundversicherung: ja oder nein.] Klären Sie die Übernahme bitte vor dem ersten Termin mit Ihrer Krankenkasse." },
    { frage: "Was bringe ich zum Erstgespräch mit?", antwort: "[Zum Beispiel Ernährungstagebuch, aktuelle Laborwerte, Medikamentenliste.]" },
    { frage: "Geht die Beratung auch online?", antwort: "[Ja oder nein, und mit welchem Programm.]" },
    { frage: "Wie sage ich einen Termin ab?", antwort: "Per E-Mail oder Telefon, mindestens [24] Stunden vorher." },
  ],
};

export const angebot = {
  titel: "Angebot und Preise",
  text: "Sie buchen einzelne Termine oder ein Paket. [Hinweis zur Zahlungsart.]",
  leistungen: [
    { name: "Erstgespräch", dauer: "[Minuten]", preis: "CHF [Betrag]", text: "Anliegen, Gewohnheiten und Ziele besprechen, erste Schritte festlegen." },
    { name: "Folgetermin", dauer: "[Minuten]", preis: "CHF [Betrag]", text: "Rückblick, offene Fragen und Anpassung Ihres Plans." },
    { name: "Paket", dauer: "[Anzahl Termine]", preis: "CHF [Betrag]", text: "Erstgespräch und mehrere Folgetermine. [Inhalt des Pakets.]" },
    { name: "[Weiteres Angebot]", dauer: "[Dauer]", preis: "CHF [Betrag]", text: "[Zum Beispiel Kurs, Vortrag oder Einkaufsbegleitung.]" },
  ],
  kasseTitel: "Krankenkasse",
  kasse: "Mit ärztlicher Verordnung beteiligt sich die Grundversicherung bei bestimmten Diagnosen, abzüglich Franchise und Selbstbehalt. [Ihre Zulassung zur Grundversicherung: ja oder nein.] [Anerkennung durch Zusatzversicherungen.] Bitte fragen Sie vor dem ersten Termin bei Ihrer Krankenkasse nach.",
  absageTitel: "Absagen",
  absage: "Bitte sagen Sie Termine mindestens [24] Stunden vorher ab. Später abgesagte oder versäumte Termine verrechne ich mit [Betrag oder Anteil].",
};

export const ueberMich = {
  titel: "Über mich",
  absaetze: [
    "Ich bin [Vor- und Nachname], [Berufstitel laut Diplom] in [Ort].",
    "[Warum haben Sie diesen Beruf gewählt? Zwei bis drei Sätze in Ihren eigenen Worten.]",
    "[Wie arbeiten Sie, und was ist Ihnen in der Beratung wichtig?]",
  ],
  werdegangTitel: "Ausbildung und Anerkennung",
  werdegang: [
    { jahr: "[Jahr]", text: "[Abschluss, Schule]" },
    { jahr: "[Jahr]", text: "[Weiterbildung]" },
    { jahr: "[Jahr]", text: "[Verband oder Kassenanerkennung]" },
  ],
};

export const kontakt = {
  titel: "Termin vereinbaren",
  text: "Schreiben Sie mir oder rufen Sie an. Ich melde mich innerhalb von [Anzahl] Arbeitstagen.",
  hinweis: "Bitte senden Sie keine Gesundheitsdaten per E-Mail. Diese besprechen wir im Termin.",
};
