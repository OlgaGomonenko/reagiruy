import { useEffect, useRef, useState } from 'react'

export interface UseGoogleSheetsResult<T> {
  data: T[] | null
  loading: boolean
  error: string | null
  /** false, если ID таблицы или API-ключ не заданы в переменных окружения */
  isConfigured: boolean
}

type MapRow<T> = (headers: string[], row: string[]) => T

/**
 * Универсальный хук для чтения табличных данных из Google Sheets API v4.
 *
 * ID таблицы приходит параметром (обычно из import.meta.env на уровне вызывающего хука),
 * а API-ключ читается прямо здесь из переменной окружения Vite — ключ никогда
 * не должен храниться в коде или "путешествовать" через параметры функций наружу приложения.
 */
export function useGoogleSheets<T>(
  sheetId: string | undefined,
  range: string,
  mapRow: MapRow<T>,
): UseGoogleSheetsResult<T> {
  const apiKey = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY as string | undefined
  const isConfigured = Boolean(sheetId && apiKey)

  const [data, setData] = useState<T[] | null>(null)
  const [loading, setLoading] = useState<boolean>(isConfigured)
  const [error, setError] = useState<string | null>(isConfigured ? null : 'not-configured')

  // mapRow может быть новой функцией на каждый рендер вызывающего компонента —
  // держим актуальную версию в ref, чтобы не перезапускать сетевой запрос из-за неё.
  // Обновляем ref в эффекте (а не во время рендера), как рекомендует React
  const mapRowRef = useRef(mapRow)
  useEffect(() => {
    mapRowRef.current = mapRow
  }, [mapRow])

  useEffect(() => {
    if (!isConfigured || !sheetId) {
      setData(null)
      setLoading(false)
      setError('not-configured')
      return
    }

    const controller = new AbortController()
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
          sheetId as string,
        )}/values/${encodeURIComponent(range)}?key=${encodeURIComponent(apiKey as string)}`

        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Ошибка запроса к Google Sheets: ${response.status}`)
        }

        const json = (await response.json()) as { values?: string[][] }
        const values = json.values
        if (!values || values.length === 0) {
          throw new Error('Google Sheets вернул пустой набор данных')
        }

        const [headers, ...rows] = values
        const mapped = rows.filter((row) => row.length > 0).map((row) => mapRowRef.current(headers, row))

        if (!cancelled) {
          setData(mapped)
          setLoading(false)
        }
      } catch (err) {
        if (cancelled || controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Неизвестная ошибка загрузки данных из Google Sheets')
        setData(null)
        setLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [isConfigured, sheetId, range, apiKey])

  return { data, loading, error, isConfigured }
}
