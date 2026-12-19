/** Маленькое кольцо «сделано из» с подписью внутри */
export default function RingProgress({ value, total, color, size = 52 }: { value: number; total: number; color: string; size?: number }) {
  const r = size / 2 - 4
  const c = 2 * Math.PI * r
  const ratio = total ? value / total : 0
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} aria-label={`Пройдено ${value} из ${total}`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(255 255 255 / 0.08)" strokeWidth="4" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-bold">
        {value}/{total}
      </span>
    </div>
  )
}
