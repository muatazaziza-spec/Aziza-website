"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/angebot", "Angebot"],
  ["/ueber-mich", "Über mich"],
  ["/kontakt", "Kontakt"],
] as const;

export function Nav() {
  const pfad = usePathname();
  return (
    <nav aria-label="Hauptnavigation">
      {links.map(([href, name]) => (
        <Link key={href} href={href} aria-current={pfad === href ? "page" : undefined}>{name}</Link>
      ))}
    </nav>
  );
}
