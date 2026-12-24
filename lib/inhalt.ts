// Alle Texte der Website stehen hier.
// Alles in [eckigen Klammern] ist ein Platzhalter und wird auf der Seite markiert.
// Klammern samt Inhalt durch den echten Text ersetzen, dann verschwindet die Markierung.

export const praxis = {
  name: "Aziza",
  zusatz: "Ernährungsberatung",
  person: "[Vor- und Nachname]",
  titel: "In Ausbildung: [Ausbildung und Schule]",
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
  text: "Ernährung, Bewegung und Psyche gehören zusammen. Ich begleite Sie Schritt für Schritt, vor Ort in [Ort] oder online.",
  // Konzept 3 und 7, siehe brand/KONZEPT-3-7.md
  dreiTitel: "Drei Zacken, eine Krone",
  dreiText: "Ernährung ist nur ein Teil des Ganzen. In der Beratung schauen wir auf drei Bereiche, die sich gegenseitig beeinflussen.",
  drei: [
    { name: "Ernährung", text: "Was und wie Sie essen: ausgewogen, mit Genuss und ohne komplizierte Regeln." },
    { name: "Bewegung", text: "Wie aktiv Ihr Alltag ist, und welche Bewegung Ihnen Freude macht." },
    { name: "Psyche", text: "Wie Stress, Gefühle und Gewohnheiten mitessen, und was Ihnen guttut." },
  ],
  siebenTitel: "Sieben Kerne meiner Arbeit",
  siebenText: "Das Wertvolle am Granatapfel steckt im Inneren. Diese sieben Grundsätze stecken in jeder Beratung.",
  sieben: [
    { name: "Zuhören", text: "Ihre Geschichte kommt vor jeder Empfehlung." },
    { name: "Hinschauen", text: "Wir finden heraus, was hinter einer Gewohnheit steckt." },
    { name: "Klarheit", text: "Ich erkläre einfach, damit Sie das Warum kennen." },
    { name: "Genuss", text: "Essen darf Freude machen, auch wenn sich etwas ändert." },
    { name: "Kleine Schritte", text: "Lieber eine machbare Veränderung als zehn Vorsätze." },
    { name: "Alltag", text: "Ihr Plan passt zu Familie, Arbeit und Budget." },
    { name: "Dranbleiben", text: "Rückschläge gehören dazu. Wir gehen gemeinsam weiter." },
  ],
  ablaufTitel: "So läuft die Beratung ab",
  ablauf: [
    { name: "Erstgespräch", text: "Wir sprechen über Ihr Anliegen, Ihren Alltag und Ihre Essgewohnheiten. Dauer: [Minuten]." },
    { name: "Ihr Plan", text: "Sie erhalten konkrete Schritte, die zu Ihrem Tagesablauf und Ihrem Geschmack passen." },
    { name: "Folgetermine", text: "Wir schauen, was funktioniert hat, und passen den Plan an. Üblicher Abstand: [Wochen]." },
  ],
  fragenTitel: "Häufige Fragen",
  fragen: [
    { frage: "Übernimmt die Krankenkasse die Kosten?", antwort: "Nein, zurzeit nicht. Ich bin noch in Ausbildung und rechne nicht über die Krankenkasse ab. Sie bezahlen die Beratung selbst." },
    { frage: "Was bringe ich zum Erstgespräch mit?", antwort: "[Zum Beispiel ein Ernährungstagebuch über drei Tage.]" },
    { frage: "Beraten Sie auch bei Krankheiten?", antwort: "Nein. Ich stelle keine Diagnosen und behandle keine Krankheiten. Bei Beschwerden, Essstörungen oder ärztlich verordneter Ernährungstherapie wenden Sie sich bitte an Ihre Ärztin, Ihren Arzt oder eine zugelassene Fachperson." },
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
  kasse: "Ich bin noch in Ausbildung und rechne zurzeit nicht über die Krankenkasse ab. Sie bezahlen die Beratung selbst.",
  absageTitel: "Absagen",
  absage: "Bitte sagen Sie Termine mindestens [24] Stunden vorher ab. Später abgesagte oder versäumte Termine verrechne ich mit [Betrag oder Anteil].",
};

export const ueberMich = {
  titel: "Über mich",
  absaetze: [
    "Ich bin [Vor- und Nachname] aus [Ort] und mache zurzeit eine Ausbildung: [Ausbildung und Schule].",
    "[Warum haben Sie diesen Beruf gewählt? Zwei bis drei Sätze in Ihren eigenen Worten.]",
    "[Wie arbeiten Sie, und was ist Ihnen in der Beratung wichtig?]",
  ],
  werdegangTitel: "Mein Weg",
  werdegang: [
    { jahr: "Heute", text: "In Ausbildung: [Ausbildung und Schule], Abschluss voraussichtlich [Jahr]" },
    { jahr: "[Jahr]", text: "[Kurs oder frühere Ausbildung]" },
    { jahr: "[Jahr]", text: "[Berufserfahrung]" },
  ],
};

export const kontakt = {
  titel: "Termin vereinbaren",
  text: "Schreiben Sie mir oder rufen Sie an. Ich melde mich innerhalb von [Anzahl] Arbeitstagen.",
  hinweis: "Bitte senden Sie keine Gesundheitsdaten per E-Mail. Diese besprechen wir im Termin.",
};
