// Gezeichneter Teller nach dem Tellermodell: 1/2 Gemüse, 1/4 Vollkorn, 1/4 Protein.
const f = (n: number) => Number(n.toFixed(1));

function Gurke({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#4f8a3c" />
      <circle r={r * 0.87} fill="#dcebae" />
      <circle r={r * 0.56} fill="#c5dc86" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="0" cy={-r * 0.36} rx={r * 0.06} ry={r * 0.14} fill="#f7fae6" transform={`rotate(${i * 45})`} />
      ))}
    </g>
  );
}
function Radieschen({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#d93a63" />
      <circle r={r * 0.84} fill="#fff5f6" />
      <circle r={r * 0.4} fill="none" stroke="#f6cfd8" strokeWidth="2" />
    </g>
  );
}
function Tomate({ x, y, r, d = 0 }: { x: number; y: number; r: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${d})`}>
      <circle r={r} fill="#d8412f" />
      <circle r={r * 0.84} fill="#ee6a4d" />
      {[0, 120, 240].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.44} rx={r * 0.32} ry={r * 0.22} fill="#f9b56a" transform={`rotate(${a})`} />
      ))}
    </g>
  );
}
function Blatt({ x, y, d, s = 1, c = "#5f9a44" }: { x: number; y: number; d: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${d}) scale(${s})`}>
      <path d="M0 70C-46 40-44-30 0-74 44-30 46 40 0 70Z" fill={c} />
      <path d="M0 74V-54M0 34l-22-18M0 34l22-18M0 4l-22-18M0 4l22-18" stroke="#cfe07a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}
function Ei({ x, y, d }: { x: number; y: number; d: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${d})`}>
      <path d="M0-52C30-52 42-8 42 12 42 38 24 52 0 52S-42 38-42 12C-42-8-30-52 0-52Z" fill="#fff" stroke="#e6e2d6" strokeWidth="3" />
      <circle cy="12" r="23" fill="#f3b02f" />
    </g>
  );
}

const koerner = Array.from({ length: 190 }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / 190) * 205;
  const w = -((i * 0.618034) % 1) * (Math.PI / 2);
  return { x: f(300 + r * Math.cos(w)), y: f(300 + r * Math.sin(w)), d: (i * 47) % 180, c: ["#c98f45", "#dba95c", "#b67a35"][i % 3] };
});
const erbsen = Array.from({ length: 62 }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / 62) * 200;
  const w = ((i * 0.618034) % 1) * (Math.PI / 2);
  return { x: f(300 + r * Math.cos(w)), y: f(300 + r * Math.sin(w)), c: i % 2 ? "#e9c987" : "#dfb96f" };
});

export function Teller() {
  return (
    <svg viewBox="0 0 600 600" role="img" aria-label="Teller, zur Hälfte mit Gemüse gefüllt, je ein Viertel mit Vollkorn und Protein">
      <defs>
        <clipPath id="links"><path d="M294 88A212 212 0 0 0 294 512Z" /></clipPath>
        <clipPath id="oben"><path d="M306 88A212 212 0 0 1 512 294H306Z" /></clipPath>
        <clipPath id="unten"><path d="M306 512A212 212 0 0 0 512 306H306Z" /></clipPath>
      </defs>
      <circle cx="300" cy="300" r="292" fill="#fff" />
      <circle cx="300" cy="300" r="232" fill="#eceee6" />
      <g clipPath="url(#links)">
        <rect x="80" y="80" width="220" height="440" fill="#3f7434" />
        <Blatt x={150} y={190} d={-30} s={1.1} />
        <Blatt x={255} y={150} d={35} c="#76ad52" />
        <Blatt x={120} y={330} d={-80} c="#76ad52" />
        <Blatt x={240} y={440} d={20} s={1.2} />
        <Blatt x={160} y={440} d={-55} />
        <Gurke x={205} y={225} r={48} />
        <Gurke x={262} y={285} r={44} />
        <Gurke x={150} y={395} r={42} />
        <Radieschen x={262} y={205} r={27} />
        <Radieschen x={128} y={262} r={30} />
        <Radieschen x={232} y={478} r={26} />
        <Radieschen x={200} y={352} r={27} />
        <Tomate x={182} y={300} r={34} d={20} />
        <Tomate x={250} y={392} r={38} d={60} />
        <Tomate x={214} y={138} r={30} />
      </g>
      <g clipPath="url(#oben)">
        <rect x="300" y="80" width="220" height="220" fill="#a86c2b" />
        {koerner.map((k, i) => (
          <ellipse key={i} rx="12" ry="6" fill={k.c} transform={`translate(${k.x} ${k.y}) rotate(${k.d})`} />
        ))}
      </g>
      <g clipPath="url(#unten)">
        <rect x="300" y="300" width="220" height="220" fill="#c79a4e" />
        {erbsen.map((k, i) => <circle key={i} cx={k.x} cy={k.y} r="14" fill={k.c} stroke="#c79a4e" strokeWidth="1.5" />)}
        <Ei x={368} y={368} d={-28} />
        <Ei x={432} y={392} d={24} />
      </g>
    </svg>
  );
}
