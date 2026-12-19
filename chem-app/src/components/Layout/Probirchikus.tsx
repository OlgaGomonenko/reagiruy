interface ProbirchikusProps {
  className?: string
  /** Помахать рукой (используется на приветственных экранах) */
  waving?: boolean
}

/** Маскот проекта — пробирка по имени Пробирчикус */
export default function Probirchikus({ className, waving = false }: ProbirchikusProps) {
  return (
    <svg viewBox="0 0 240 320" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="probirych-liquid" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="55%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>

      {/* Ноги */}
      <path d="M100 250 L88 288" stroke="#9b96b3" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="86" cy="292" r="9" fill="#c084fc" />
      <path d="M140 250 L152 288" stroke="#9b96b3" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="154" cy="292" r="9" fill="#c084fc" />

      {/* Руки */}
      <path
        d="M78 175 C55 175 40 160 30 140"
        stroke="#9b96b3"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        style={waving ? { transformOrigin: '78px 175px', animation: 'probirchikus-wave 1.4s ease-in-out infinite' } : undefined}
      />
      <circle cx="28" cy="136" r="10" fill="#67e8f9" />
      <path d="M162 175 C185 175 200 190 208 208" stroke="#9b96b3" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="210" cy="212" r="10" fill="#67e8f9" />

      {/* Колба-тело */}
      <path
        d="M96 20 H144 V130 L184 230 C192 250 178 268 156 268 H84 C62 268 48 250 56 230 L96 130 Z"
        fill="rgba(231,229,240,0.06)"
        stroke="#c084fc"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Горлышко */}
      <rect x="92" y="10" width="56" height="16" rx="6" fill="none" stroke="#c084fc" strokeWidth="6" />

      {/* Жидкость */}
      <path
        d="M68 232 C74 214 84 190 96 160 L144 160 C156 190 166 214 172 232 C178 248 168 260 152 260 H88 C72 260 62 248 68 232 Z"
        fill="url(#probirych-liquid)"
      />
      {/* Пузырьки */}
      <circle cx="104" cy="210" r="6" fill="#e7e5f0" opacity="0.8" />
      <circle cx="128" cy="230" r="4" fill="#e7e5f0" opacity="0.7" />
      <circle cx="140" cy="195" r="3.5" fill="#e7e5f0" opacity="0.6" />

      {/* Блик на стекле */}
      <path d="M104 40 L84 150" stroke="#e7e5f0" strokeWidth="4" strokeLinecap="round" opacity="0.15" />

      {/* Лицо */}
      <circle cx="102" cy="196" r="7" fill="#0b0a14" />
      <circle cx="104" cy="193" r="2" fill="#e7e5f0" />
      <circle cx="140" cy="196" r="7" fill="#0b0a14" />
      <circle cx="142" cy="193" r="2" fill="#e7e5f0" />
      <path d="M108 216 Q121 226 134 216" stroke="#0b0a14" strokeWidth="4" strokeLinecap="round" fill="none" />

      {waving && (
        <style>{`
          @keyframes probirchikus-wave {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-18deg); }
          }
        `}</style>
      )}
    </svg>
  )
}
