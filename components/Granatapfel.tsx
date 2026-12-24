// Grafiken zum Konzept 3 und 7. Formen und Positionen stammen aus brand/LOGO.md.
const oeffnung = "M0 -58C52 -22 52 40 0 76C-52 40 -52 -22 0 -58Z";
export const kern = "M0 -13C8 -4 9 1 9 4A9 9 0 0 1 -9 4C-9 1 -8 -4 0 -13Z";
const lage = [[0, -26, 0], [-17, -1, -20], [17, -1, 20], [0, 14, 0], [-16, 31, -15], [16, 31, 15], [0, 49, 0]];

export function Zacke() {
  return <svg className="zacke" viewBox="0 0 26 24" aria-hidden="true"><path d="M0 24L13 0L26 24Z" /></svg>;
}

/** Bewegter Granatapfel für die Startseite. In Ruhe sieht er aus wie /logo/aziza-symbol-3d.svg. */
export function GranatapfelBewegt() {
  return (
    <svg className="held-bild apfel" viewBox="0 0 260 300" aria-hidden="true">
      <defs>
        <radialGradient id="a-koerper" gradientUnits="userSpaceOnUse" cx="-34" cy="-34" r="150"><stop offset="0" stopColor="#B53A56" /><stop offset=".45" stopColor="#8E1F3B" /><stop offset="1" stopColor="#5E1026" /></radialGradient>
        <linearGradient id="a-krone" gradientUnits="userSpaceOnUse" x1="-30" y1="-128" x2="26" y2="-74"><stop offset="0" stopColor="#AC3550" /><stop offset=".55" stopColor="#8A1D38" /><stop offset="1" stopColor="#5E1026" /></linearGradient>
        <radialGradient id="a-glanz"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="a-oeffnung" gradientUnits="userSpaceOnUse" x1="-34" y1="-30" x2="34" y2="46"><stop offset="0" stopColor="#E3AFA9" /><stop offset=".4" stopColor="#F6D3CC" /><stop offset="1" stopColor="#FDEBE6" /></linearGradient>
        <linearGradient id="a-rand" gradientUnits="userSpaceOnUse" x1="-40" y1="-30" x2="40" y2="50"><stop offset="0" stopColor="#6A142C" /><stop offset="1" stopColor="#C9607A" /></linearGradient>
        <radialGradient id="a-kern" cx=".36" cy=".5" r=".7"><stop offset="0" stopColor="#C74A65" /><stop offset=".55" stopColor="#92203D" /><stop offset="1" stopColor="#6A142C" /></radialGradient>
      </defs>
      <g transform="translate(130 168)">
        <path className="a-krone" fill="url(#a-krone)" d="M-26 -76L-36 -124L-13 -108L0 -132L13 -108L36 -124L26 -76Z" />
        <path fill="url(#a-koerper)" d="M-24 -84Q0 -90 24 -84C68 -74 94 -38 94 4C94 58 52 96 0 96C-52 96 -94 58 -94 4C-94 -38 -68 -74 -24 -84Z" />
        <ellipse cx="-52" cy="-30" rx="24" ry="40" transform="rotate(32 -52 -30)" fill="url(#a-glanz)" />
        <path className="a-oeffnung" fill="url(#a-oeffnung)" stroke="url(#a-rand)" strokeWidth="2.4" d={oeffnung} />
        {/* Der unterste Kern fällt beim Scrollen zuerst. */}
        {lage.map(([x, y, w], i) => (
          <g key={i} className="a-fall" style={{ "--i": 6 - i } as React.CSSProperties}>
            <g transform={`translate(${x} ${y})`}>
              <g className="a-kern">
                <path fill="url(#a-kern)" transform={`rotate(${w})`} d={kern} />
                <ellipse cx="-3" cy="1" rx="1.7" ry="2.8" fill="#fff" opacity=".5" />
              </g>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
