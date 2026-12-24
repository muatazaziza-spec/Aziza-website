import { praxis as p } from "./inhalt";

// Rechtstexte für die Schweiz. Entwurf, vor dem Start fachlich prüfen lassen.
// [Klammern] sind Platzhalter wie in inhalt.ts.
// Wichtig: Sobald ein neuer Dienst dazukommt (Buchungstool, Statistik, Formular,
// Newsletter), muss die Datenschutzerklärung angepasst werden.

export type Abschnitt = { titel: string; absaetze?: string[]; liste?: string[] };

export const impressum: Abschnitt[] = [
  {
    titel: "Berufliche Angaben",
    liste: [
      `Berufsbezeichnung: ${p.titel}`,
      "Ausbildungsabschluss: [Diplom, Schule, Land]",
      "Berufsausübungsbewilligung: [Kanton, falls vorhanden]",
      "Berufsverband: [Verband, falls Mitglied]",
      "Unternehmens-Identifikationsnummer: [CHE-Nummer, falls vorhanden]",
    ],
  },
  {
    titel: "Hinweis zu den Inhalten",
    absaetze: [
      "Die Informationen auf dieser Website sind allgemeiner Art. Sie ersetzen keine persönliche Beratung und keine ärztliche Untersuchung oder Behandlung.",
      "Für Inhalte verlinkter Websites sind deren Betreiber verantwortlich.",
    ],
  },
  {
    titel: "Urheberrecht",
    absaetze: [
      `Texte, Bilder und Logo gehören ${p.person} oder werden mit Erlaubnis verwendet. Bitte fragen Sie an, bevor Sie Inhalte übernehmen.`,
    ],
  },
];

export const datenschutzEinleitung =
  "Hier erfahren Sie, welche Personendaten ich bearbeite, wozu ich sie brauche und welche Rechte Sie haben. Grundlage ist das Schweizer Datenschutzgesetz (DSG).";

export const datenschutz: Abschnitt[] = [
  {
    titel: "Verantwortlich",
    absaetze: [
      `${p.person}, ${p.name} ${p.zusatz}, ${p.strasse}, ${p.ort}, ${p.land}. Bei Fragen zum Datenschutz erreichen Sie mich per E-Mail: ${p.email}.`,
    ],
  },
  {
    titel: "Besuch der Website",
    absaetze: [
      "Beim Aufruf der Website fallen technische Daten an: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite sowie Angaben zu Browser und Gerät. Sie sind nötig, um die Website auszuliefern, zu schützen und Fehler zu beheben.",
      "Die Website setzt keine Cookies und verwendet keine Statistik- oder Werbedienste. Schriften werden von der Website selbst geladen, nicht von Google.",
    ],
  },
  {
    titel: "Ihre Anfrage",
    absaetze: [
      "Wenn Sie mich kontaktieren, bearbeite ich Ihre Kontaktdaten und den Inhalt Ihrer Nachricht, um Ihre Anfrage zu beantworten und Termine zu vereinbaren. Kommt keine Beratung zustande, lösche ich die Daten nach [Anzahl] Monaten.",
      "Eine gewöhnliche E-Mail ist nicht durchgehend verschlüsselt. Bitte senden Sie mir auf diesem Weg keine Gesundheitsdaten.",
    ],
  },
  {
    titel: "Beratung und Gesundheitsdaten",
    absaetze: [
      "Für die Beratung bearbeite ich Angaben zu Ihrer Person, Gesundheit und Ernährung sowie Abrechnungsdaten. Gesundheitsdaten sind besonders schützenswert. Ich verwende sie nur für Ihre Beratung, die Dokumentation und die Abrechnung.",
      "Ich unterstehe dem Berufsgeheimnis nach Art. 321 des Strafgesetzbuchs. Angaben an Ihre Ärztin, Ihren Arzt oder andere Fachpersonen gebe ich nur mit Ihrer Einwilligung weiter oder wenn das Gesetz es verlangt oder erlaubt.",
    ],
  },
  {
    titel: "Wer Daten erhalten kann",
    absaetze: ["Ich verkaufe keine Daten. Soweit nötig, erhalten folgende Stellen Daten:"],
    liste: [
      "Hosting der Website: Vercel Inc., USA",
      "E-Mail: [Anbieter und Land]",
      "Praxissoftware und Ablage: [Anbieter und Land]",
      "Online-Beratung: [Programm, Anbieter und Land]",
      "Krankenversicherung und Abrechnungsstelle, soweit für die Abrechnung nötig",
      "[Weitere Empfänger, zum Beispiel Treuhand]",
    ],
  },
  {
    titel: "Daten im Ausland",
    absaetze: [
      "Vercel bearbeitet technische Daten in den USA und liefert die Website über Server in weiteren Ländern weltweit aus. Vercel gibt an, nach dem Swiss-U.S. Data Privacy Framework zertifiziert zu sein. Für zertifizierte Unternehmen in den USA anerkennt der Bundesrat einen angemessenen Datenschutz.",
      "[Länder und Schutzmassnahmen der übrigen Anbieter ergänzen.]",
    ],
  },
  {
    titel: "Wie lange ich Daten aufbewahre",
    absaetze: [
      "Ich bewahre Daten so lange auf, wie es für den Zweck nötig ist oder das Gesetz es verlangt. Rechnungen und Buchhaltungsbelege bewahre ich 10 Jahre auf. Die Beratungsdokumentation bewahre ich [Anzahl Jahre, je nach Kanton] Jahre auf.",
    ],
  },
  {
    titel: "Ihre Rechte",
    absaetze: ["Sie können im Rahmen des Gesetzes:"],
    liste: [
      "Auskunft über Ihre Daten verlangen",
      "falsche Daten berichtigen lassen",
      "die Löschung verlangen oder einer Bearbeitung widersprechen",
      "Ihre Daten in einem gängigen elektronischen Format erhalten",
      "eine Einwilligung jederzeit für die Zukunft widerrufen",
    ],
  },
  {
    titel: "Fragen und Beschwerden",
    absaetze: [
      `Schreiben Sie an ${p.email}. Zum Schutz Ihrer Daten kann ich einen Nachweis Ihrer Identität verlangen. Sie können sich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden: www.edoeb.admin.ch.`,
    ],
  },
  { titel: "Stand", absaetze: ["[Datum der Veröffentlichung]. Ändert sich die Bearbeitung, passe ich diese Erklärung an."] },
];
