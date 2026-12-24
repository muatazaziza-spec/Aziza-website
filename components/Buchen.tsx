import Link from "next/link";
import { praxis } from "@/lib/inhalt";

export function Buchen() {
  return praxis.buchungslink ? (
    <a className="knopf" href={praxis.buchungslink}>Erstgespräch buchen</a>
  ) : (
    <Link className="knopf" href="/kontakt">Erstgespräch buchen</Link>
  );
}
