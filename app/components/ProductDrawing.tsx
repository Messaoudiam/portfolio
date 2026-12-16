/** Vue éclatée isométrique d'un produit web : quatre couches reliées par leurs coins. */
const W = 150;
const D = 112;
const STEP = 92;
const ORIGIN = { x: 112, y: 18 };
const COS = 0.866;

const iso = (level: number) => `matrix(${COS} .5 ${-COS} .5 ${ORIGIN.x} ${ORIGIN.y + level * STEP})`;
const point = (x: number, y: number, level: number) => ({
  x: ORIGIN.x + (x - y) * COS,
  y: ORIGIN.y + (x + y) / 2 + level * STEP,
});

const FACES = [
  <g key="interface">
    <path d={`M0 14H${W}M38 14V${D}`} />
    <circle cx="8" cy="7" r="2" />
    <circle cx="16" cy="7" r="2" />
    <path d="M8 28H30M8 40H30M8 52H30" />
    <rect x="50" y="26" width="38" height="34" />
    <rect x="98" y="26" width="40" height="34" />
    <path d="M50 74H138M50 86H138M50 98H112" />
  </g>,
  <g key="api">
    <rect x="58" y="42" width="34" height="28" fill="currentColor" />
    <rect x="12" y="14" width="26" height="20" />
    <rect x="12" y="78" width="26" height="20" />
    <rect x="112" y="14" width="26" height="20" />
    <rect x="112" y="78" width="26" height="20" />
    <path d="M38 24H75V42M112 24H75M38 88H75V70M112 88H75" />
  </g>,
  <g key="data">
    <path d="M14 14H136V98H14ZM14 35H136M14 56H136M14 77H136M54 14V98M95 14V98" />
    <rect x="14" y="14" width="122" height="21" fill="currentColor" />
  </g>,
  <g key="deploy">
    <path d="M0 28H150M0 56H150M0 84H150M30 0V112M60 0V112M90 0V112M120 0V112" strokeWidth=".5" />
    <rect x="45" y="28" width="60" height="56" fill="#fff" />
    <path d="M75 72V40M62 53L75 40L88 53" strokeWidth="2" />
  </g>,
];

type Props = { alt: string; layers: string[]; className?: string };

export default function ProductDrawing({ alt, layers, className }: Props) {
  return (
    <svg viewBox="0 0 350 428" role="img" aria-label={alt} className={className} fill="none" stroke="currentColor">
      {[
        [0, D],
        [W, 0],
        [W, D],
      ].map(([x, y]) => {
        const from = point(x, y, 0);
        const to = point(x, y, 3);
        return (
          <line key={`${x}-${y}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} strokeWidth=".75" strokeDasharray="3 4" />
        );
      })}
      {[3, 2, 1, 0].map((level) => {
        const corner = point(W, 0, level);
        return (
          <g key={level}>
            <g transform={iso(level)}>
              <rect width={W} height={D} fill="#fff" strokeWidth="1.25" />
              {FACES[level]}
            </g>
            <path d={`M${corner.x} ${corner.y}H${corner.x + 14}`} />
            <circle cx={corner.x} cy={corner.y} r="2.5" fill="currentColor" stroke="none" />
          </g>
        );
      })}
      {layers.map((layer, level) => {
        const corner = point(W, 0, level);
        return (
          <text key={layer} x={corner.x - 2} y={corner.y - 10} fill="currentColor" stroke="none" fontSize="13">
            {layer}
          </text>
        );
      })}
    </svg>
  );
}
