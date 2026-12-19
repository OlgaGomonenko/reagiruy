import { motion } from 'framer-motion'
import type { Reaction } from '../../types'
import EffectAnimation from './EffectAnimation'

interface ReactionResultProps {
  reaction: Reaction
}

/**
 * videoUrl приходит из внешнего источника (Google Sheets), поэтому перед использованием
 * его как src видео проверяем, что это непустая строка, начинающаяся с https://.
 */
function isValidVideoUrl(url: string): boolean {
  return typeof url === 'string' && url.trim().length > 0 && url.trim().startsWith('https://')
}

export default function ReactionResult({ reaction }: ReactionResultProps) {
  const hasVideo = isValidVideoUrl(reaction.videoUrl)

  return (
    <motion.div
      key={reaction.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-5"
    >
      {/* Уравнение реакции — только текст, данные могут приходить извне */}
      <div className="rounded-2xl border border-lab-border bg-lab-surface px-5 py-4 text-center">
        <p className="font-mono text-lg text-lab-green-light sm:text-xl">{reaction.equation}</p>
      </div>

      {hasVideo ? (
        <video
          key={reaction.videoUrl}
          className="h-56 w-full rounded-2xl border border-lab-border bg-black object-cover sm:h-64"
          src={reaction.videoUrl}
          controls
          playsInline
        />
      ) : (
        <EffectAnimation effectType={reaction.effectType} />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-lab-border bg-lab-surface p-4">
          <h3 className="mb-1.5 text-sm font-semibold text-lab-violet-light">Что происходит и почему</h3>
          <p className="text-sm leading-relaxed text-lab-text-muted">{reaction.description}</p>
        </div>
        <div className="rounded-xl border border-lab-border bg-lab-surface p-4">
          <h3 className="mb-1.5 text-sm font-semibold text-lab-cyan-light">Где встречается в жизни</h3>
          <p className="text-sm leading-relaxed text-lab-text-muted">{reaction.realLife}</p>
        </div>
      </div>
    </motion.div>
  )
}
