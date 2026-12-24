// Grafiken zum Konzept 3 und 7. Formen und Positionen stammen aus brand/LOGO.md.
const oeffnung = "M0 -58C52 -22 52 40 0 76C-52 40 -52 -22 0 -58Z";
const kern = "M0 -13C8 -4 9 1 9 4A9 9 0 0 1 -9 4C-9 1 -8 -4 0 -13Z";
const lage = [[0, -26, 0], [-17, -1, -20], [17, -1, 20], [0, 14, 0], [-16, 31, -15], [16, 31, 15], [0, 49, 0]];

export function Zacke() {
  return <svg className="zacke" viewBox="0 0 26 24" aria-hidden="true"><path d="M0 24L13 0L26 24Z" /></svg>;
}

export function Kerne() {
  return (
    <svg className="kerne-bild" viewBox="-44 -60 88 138" aria-hidden="true">
      <path d={oeffnung} className="k-oeffnung" />
      {lage.map(([x, y, w], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={kern} transform={`rotate(${w})`} className="k-kern" />
          <text y="6.6" textAnchor="middle">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
