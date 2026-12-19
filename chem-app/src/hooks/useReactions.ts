import { useMemo } from 'react'
import type { Reaction, ReactionEffectType } from '../types'
import { useGoogleSheets } from './useGoogleSheets'
import localReactions from '../data/reactions.sample.json'

// ID таблицы читаем из переменных окружения Vite — секретов в коде быть не должно
const SHEET_ID = import.meta.env.VITE_GOOGLE_SHEETS_ID as string | undefined
// Читаем с 1-й строки: useGoogleSheets берёт первую строку как заголовки колонок
const RANGE = 'Reactions!A1:H'

const VALID_EFFECTS: readonly ReactionEffectType[] = [
  'bubbles',
  'precipitate',
  'flash',
  'smoke',
  'color-change',
  'none',
]

function isValidEffect(value: string): value is ReactionEffectType {
  return (VALID_EFFECTS as readonly string[]).includes(value)
}

/** Заголовки колонок в таблице: id, substance_a, substance_b, equation, effect_type, description, real_life, video_url */
function mapRowToReaction(headers: string[], row: string[]): Reaction {
  const get = (key: string): string => {
    const index = headers.indexOf(key)
    if (index === -1) return ''
    return (row[index] ?? '').trim()
  }

  const substanceA = get('substance_a')
  const substanceB = get('substance_b')
  const rawEffect = get('effect_type').toLowerCase()

  return {
    id: get('id') || `${substanceA}-${substanceB}`,
    substanceA,
    substanceB,
    equation: get('equation'),
    effectType: isValidEffect(rawEffect) ? rawEffect : 'none',
    description: get('description'),
    realLife: get('real_life'),
    videoUrl: get('video_url'),
  }
}

export interface UseReactionsResult {
  reactions: Reaction[]
  loading: boolean
  error: string | null
  source: 'sheets' | 'local'
}

/**
 * Отдаёт базу реакций: из Google Sheets, если таблица настроена и ответила успешно,
 * иначе — из локального офлайн-фолбэка (src/data/reactions.sample.json).
 */
export function useReactions(): UseReactionsResult {
  const { data, loading, error, isConfigured } = useGoogleSheets<Reaction>(SHEET_ID, RANGE, mapRowToReaction)

  // Показываем локальные данные, пока Google Sheets не настроен, не ответил успехом
  // или вернул пустой список — так модуль всегда работает офлайн "из коробки"
  const useLocal = !isConfigured || Boolean(error) || !data || data.length === 0

  const reactions = useMemo<Reaction[]>(() => {
    return useLocal ? (localReactions as Reaction[]) : (data as Reaction[])
  }, [useLocal, data])

  return {
    reactions,
    loading: isConfigured ? loading : false,
    error: isConfigured ? error : null,
    source: useLocal ? 'local' : 'sheets',
  }
}

/** Ищет реакцию по неупорядоченной паре веществ, без учёта регистра и лишних пробелов */
export function findReaction(reactions: Reaction[], substanceA: string, substanceB: string): Reaction | null {
  const a = substanceA.toLowerCase().trim()
  const b = substanceB.toLowerCase().trim()

  const found = reactions.find((reaction) => {
    const ra = reaction.substanceA.toLowerCase().trim()
    const rb = reaction.substanceB.toLowerCase().trim()
    return (ra === a && rb === b) || (ra === b && rb === a)
  })

  return found ?? null
}
