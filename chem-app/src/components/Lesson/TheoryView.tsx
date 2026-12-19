import { motion } from 'framer-motion'
import type { TheoryCard } from '../../types'
import Mascot from '../ui/Mascot'
import RichText from './RichText'
import Chem from '../ui/Chem'

/** Короткая теория перед заданиями: Пробирчикус «объясняет» */
export default function TheoryView({ theory }: { theory: TheoryCard }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end gap-3">
        <Mascot mood="idea" className="h-28 w-28 shrink-0 sm:h-36 sm:w-36" />
        <div className="relative mb-6 rounded-3xl rounded-bl-md border border-white/10 bg-lab-surface-2 px-4 py-3 text-sm font-semibold text-lab-text-muted">
          Сначала немного теории — это займёт минуту!
        </div>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass flex flex-col gap-4 rounded-3xl p-5 sm:p-6"
      >
        <h2 className="font-display text-2xl font-bold">{theory.title}</h2>
        {theory.paragraphs.map((p) => (
          <p key={p} className="leading-relaxed text-lab-text-muted">
            <RichText text={p} />
          </p>
        ))}
        {theory.examples && (
          <div className="grid grid-cols-3 gap-3 pt-2">
            {theory.examples.map((ex) => (
              <div key={ex.big} className="flex flex-col items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-4 text-center">
                <span className="font-sans text-3xl font-extrabold text-brand">
                  <Chem text={ex.big} />
                </span>
                <span className="text-xs text-lab-text-muted">{ex.caption}</span>
              </div>
            ))}
          </div>
        )}
      </motion.article>
    </div>
  )
}
