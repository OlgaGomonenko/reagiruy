/** Начало адреса сайта: «/» или «/reagiruy/» на GitHub Pages */
const BASE = import.meta.env.BASE_URL

/** Эмоции Пробирчикуса — по одному рисунку на каждую (public/mascot) */
export type MascotMood = 'hello' | 'idea' | 'think' | 'doubt' | 'focus' | 'experiment'

const ALT: Record<MascotMood, string> = {
  hello: 'Пробирчикус машет рукой',
  idea: 'У Пробирчикуса идея',
  think: 'Пробирчикус задумался',
  doubt: 'Пробирчикус сомневается',
  focus: 'Пробирчикус рассматривает через лупу',
  experiment: 'Пробирчикус проводит опыт',
}

interface MascotProps {
  mood: MascotMood
  className?: string
  /** Лёгкое «парение» вверх-вниз */
  floating?: boolean
}

/** Маскот проекта — Пробирчикус. Рисунки с прозрачным фоном и светлым контуром */
export default function Mascot({ mood, className = '', floating = false }: MascotProps) {
  return (
    <img
      src={`${BASE}mascot/${mood}-512.webp`}
      srcSet={`${BASE}mascot/${mood}-256.webp 256w, ${BASE}mascot/${mood}-512.webp 512w`}
      sizes="(max-width: 640px) 160px, 256px"
      alt={ALT[mood]}
      draggable={false}
      className={`object-contain select-none drop-shadow-[0_10px_30px_rgba(52,211,153,0.25)] ${floating ? 'animate-float' : ''} ${className}`}
    />
  )
}
