import type { Metadata } from "next";
import { Offen } from "@/components/Offen";
import { Text } from "@/components/Text";
import { ueberMich as u } from "@/lib/inhalt";

export const metadata: Metadata = { title: "Über mich" };

export default function UeberMich() {
  return (
    <>
      <div className="breite seite person">
        <img className="bild" src="/bilder/portraet.svg" width={960} height={1200} alt="" />
        <div>
          <h1>{u.titel}</h1>
          {u.absaetze.map((a, i) => <p key={i} className={i ? "" : "gross"}><Text>{a}</Text></p>)}
          <h2 className="zwischen">{u.werdegangTitel}</h2>
          <dl className="werdegang">
            {u.werdegang.map((w, i) => <div key={i}><dt><Text>{w.jahr}</Text></dt><dd><Text>{w.text}</Text></dd></div>)}
          </dl>
        </div>
      </div>
      <Offen />
    </>
  );
}
