import Link from "next/link";

/**
 * La vitrina del inicio: dos repisas con velas y arreglos reales del catálogo.
 * Cada pieza lleva a su colección. `alto` es relativo (100 = la más alta) y
 * `mechas` dice, en % del ancho, dónde prende cada llama.
 */
type PiezaVitrina = {
  foto: string;
  nombre: string;
  precio: string;
  destino: string;
  ancho: number;
  largo: number;
  alto: number;
  mechas?: number[];
  /** Cera blanca: se entibia un poco para que converse con el beige. */
  cera?: boolean;
  soloPc?: boolean;
};

const repisas: PiezaVitrina[][] = [
  [
    { foto: "florecer", nombre: "Florecer", precio: "$80.000", destino: "aromaticas", ancho: 596, largo: 720, alto: 62 },
    { foto: "columna", nombre: "Columna", precio: "$25.000", destino: "decorativas", ancho: 287, largo: 563, alto: 74, mechas: [52.4], cera: true, soloPc: true },
    { foto: "nordica", nombre: "Dúo nórdica", precio: "$70.000", destino: "decorativas", ancho: 205, largo: 720, alto: 102, mechas: [45.9], cera: true },
    { foto: "bouquet-verde", nombre: "Bouquet mediano", precio: "$150.000", destino: "arreglos-mediano", ancho: 576, largo: 720, alto: 94 },
    { foto: "seda", nombre: "Seda espiral", precio: "$35.000", destino: "decorativas", ancho: 461, largo: 595, alto: 54, mechas: [46.9], cera: true, soloPc: true },
    { foto: "lavanda", nombre: "Lavanda Vainilla", precio: "$80.000", destino: "aromaticas", ancho: 419, largo: 595, alto: 62 },
  ],
  [
    { foto: "lana", nombre: "Lana XL", precio: "$70.000", destino: "decorativas", ancho: 490, largo: 598, alto: 56, mechas: [35.7, 68.5], cera: true },
    { foto: "bouquet-crema", nombre: "Bouquet mini", precio: "$100.000", destino: "arreglos-mini", ancho: 557, largo: 720, alto: 102 },
    { foto: "flor", nombre: "Flor", precio: "$20.000", destino: "decorativas", ancho: 376, largo: 472, alto: 44, mechas: [44.4], cera: true, soloPc: true },
    { foto: "bouquet-maxi", nombre: "Bouquet maxi", precio: "$200.000", destino: "arreglos-maxi", ancho: 410, largo: 569, alto: 104 },
    { foto: "clasica", nombre: "Clásica", precio: "$65.000", destino: "aromaticas", ancho: 376, largo: 556, alto: 60, soloPc: true },
  ],
];

const Llama = ({ x }: { x: number }) => (
  <span className="llama" style={{ left: `${x}%` }} aria-hidden="true">
    <span className="llama-luz" />
    <svg viewBox="0 0 40 66">
      <g filter="url(#fl-suave)">
        <path d="M20 3C22 17 31 30 31 46a11 13 0 0 1-22 0C9 30 18 17 20 3z" fill="url(#fl-ext)" />
        <path d="M20 22c1.4 9 6 16 6 25a6 8 0 0 1-12 0c0-9 4.6-16 6-25z" fill="url(#fl-int)" />
        <ellipse cx="20" cy="57" rx="7" ry="4.5" fill="url(#fl-base)" />
      </g>
    </svg>
  </span>
);

export default function Vitrina() {
  return (
    <div className="vitrina">
      <svg width="0" height="0" className="vitrina-defs" aria-hidden="true">
        <defs>
          <linearGradient id="fl-ext" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff8a1e" stopOpacity="0" />
            <stop offset=".22" stopColor="#ff9a2e" stopOpacity=".75" />
            <stop offset=".6" stopColor="#ffc35a" />
            <stop offset=".9" stopColor="#ffb44a" stopOpacity=".85" />
            <stop offset="1" stopColor="#f08a2a" stopOpacity=".35" />
          </linearGradient>
          <radialGradient id="fl-int" cx="50%" cy="68%" r="62%">
            <stop offset="0" stopColor="#fffdf2" />
            <stop offset=".5" stopColor="#fff0b8" />
            <stop offset="1" stopColor="#ffd070" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="fl-base" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#7fb2ff" stopOpacity=".75" />
            <stop offset="1" stopColor="#3f6fe0" stopOpacity="0" />
          </radialGradient>
          <filter id="fl-suave" x="-30%" y="-10%" width="160%" height="120%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>
      </svg>
      <div className="vitrina-letrero late" aria-hidden="true" />
      {repisas.map((piezas, r) => (
        <div className="repisa" key={r}>
          <div className="repisa-piezas">
            {piezas.map((p) => (
              <Link
                key={p.foto}
                href={`/velas#${p.destino}`}
                className={`vit${p.cera ? " cera" : ""}${p.soloPc ? " solo-pc" : ""}`}
                style={{ "--alto": p.alto, aspectRatio: `${p.ancho} / ${p.largo}` } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/v-${p.foto}.webp`} alt="" width={p.ancho} height={p.largo} />
                {p.mechas?.map((x) => <Llama key={x} x={x} />)}
                <span className="vit-nombre">
                  {p.nombre} <b>{p.precio}</b>
                </span>
              </Link>
            ))}
          </div>
          <div className="repisa-tabla" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
