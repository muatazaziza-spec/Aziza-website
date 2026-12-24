/** Zeigt Text an und markiert [Platzhalter] sichtbar. */
export function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/).map((teil, i) =>
    teil.startsWith("[") ? (
      <mark key={i} className="platz">{teil.slice(1, -1)}</mark>
    ) : (
      teil
    ),
  );
}

export const istPlatzhalter = (s: string) => s.includes("[");
