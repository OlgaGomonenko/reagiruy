import type { Reaction } from '../types'
import localReactions from '../data/reactions.sample.json'

// База реакций хранится в проекте: приложение полностью работает офлайн
const reactions = localReactions as Reaction[]

export interface UseReactionsResult {
  reactions: Reaction[]
}

/** Отдаёт базу реакций из src/data/reactions.sample.json */
export function useReactions(): UseReactionsResult {
  return { reactions }
}

/** Ищет реакцию по неупорядоченной паре веществ, без учёта регистра и лишних пробелов */
export function findReaction(list: Reaction[], substanceA: string, substanceB: string): Reaction | null {
  const a = substanceA.toLowerCase().trim()
  const b = substanceB.toLowerCase().trim()

  const found = list.find((reaction) => {
    const ra = reaction.substanceA.toLowerCase().trim()
    const rb = reaction.substanceB.toLowerCase().trim()
    return (ra === a && rb === b) || (ra === b && rb === a)
  })

  return found ?? null
}
