import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { CHAPTERS } from '../../learn/chapters'
import { downloadText, mean, parseRecords, pct, SURVEY, toCsv } from '../../learn/study'
import type { StudyRecord } from '../../learn/study'
import Button from '../ui/Button'

// Цвета графика: «вход» — нейтральный серый (точка отсчёта), «итог» — голубой; пара проверена на различимость
const PRE_COLOR = '#6b6880'
const POST_COLOR = '#0ea5e9'

const fmt = (v: number | null, unit = '') => (v === null ? '—' : `${String(v).replace('.', ',')}${unit}`)

function chapterPct(records: StudyRecord[], kind: 'pre' | 'post', chapterId: string): number | null {
  return mean(
    records.map((r) => {
      const cell = r[kind]?.byChapter?.[chapterId]
      return cell && cell[1] ? (cell[0] / cell[1]) * 100 : null
    }),
  )
}

function Tile({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass flex flex-col gap-1 rounded-3xl p-4">
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="text-xs text-lab-text-muted">{label}</div>
    </div>
  )
}

/** Маршрут /study/summary — сводка для организатора апробации по строкам, присланным учениками */
export default function SummaryPage() {
  const [text, setText] = useState('')
  const { records, bad } = useMemo(() => parseRecords(text), [text])

  const paired = records.filter((r) => pct(r.pre) !== null && pct(r.post) !== null)
  const preMean = mean(records.map((r) => pct(r.pre)))
  const postMean = mean(records.map((r) => pct(r.post)))
  const gain = mean(paired.map((r) => pct(r.post)! - pct(r.pre)!))
  const improved = paired.filter((r) => pct(r.post)! > pct(r.pre)!).length
  const surveyed = records.filter((r) => r.survey)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Сводка апробации</h1>
        <p className="text-sm text-lab-text-muted">
          Вставь строки, которые прислали ученики (кнопка «Скопировать» в разделе «Апробация»), — каждую с новой строки. Данные никуда не
          отправляются, всё считается на этом устройстве.
        </p>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        placeholder={'{"app":"reagiruy","v":1,"id":"R-…", …}\n{"app":"reagiruy","v":1,"id":"R-…", …}'}
        className="glass resize-y rounded-3xl p-4 font-mono text-xs outline-none focus:border-lab-violet"
      />
      {bad > 0 && <p className="-mt-3 text-sm text-lab-acid">Не удалось прочитать строк: {bad}. Проверь, что строка скопирована целиком.</p>}

      {records.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Tile value={String(records.length)} label="участников" />
            <Tile value={fmt(preMean, '%')} label="входной тест, среднее" />
            <Tile value={fmt(postMean, '%')} label="итоговый тест, среднее" />
            <Tile
              value={gain === null ? '—' : `${gain >= 0 ? '+' : '−'}${fmt(Math.abs(gain))}`}
              label={`прирост, п. п. (улучшили ${improved} из ${paired.length})`}
            />
          </div>

          <section className="glass flex flex-col gap-4 rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold">Верные ответы по главам, %</h2>
              <div className="flex gap-4 text-xs text-lab-text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: PRE_COLOR }} /> вход
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: POST_COLOR }} /> итог
                </span>
              </div>
            </div>
            {CHAPTERS.map((c) => {
              const rows: ['вход' | 'итог', number | null, string][] = [
                ['вход', chapterPct(records, 'pre', c.id), PRE_COLOR],
                ['итог', chapterPct(records, 'post', c.id), POST_COLOR],
              ]
              return (
                <div key={c.id} className="flex flex-col gap-1">
                  <span className="text-sm">{c.title}</span>
                  {rows.map(([label, v, color]) => (
                    <div key={label} className="flex items-center gap-2" title={`${c.title}, ${label}: ${fmt(v, '%')}`}>
                      <div className="h-3 flex-1">
                        <div className="h-full rounded-r" style={{ width: `${v ?? 0}%`, background: color, minWidth: v ? 2 : 0 }} />
                      </div>
                      <span className="w-12 text-right text-xs text-lab-text-muted tabular-nums">{fmt(v === null ? null : Math.round(v), '%')}</span>
                    </div>
                  ))}
                </div>
              )
            })}
          </section>

          {surveyed.length > 0 && (
            <section className="glass flex flex-col gap-3 rounded-3xl p-5">
              <h2 className="font-display font-bold">Анкета: среднее по шкале 1–5 (ответили {surveyed.length})</h2>
              {SURVEY.map((s, i) => (
                <div key={s} className="flex items-center justify-between gap-3 text-sm">
                  <span>{s}</span>
                  <span className="font-bold tabular-nums">{fmt(mean(surveyed.map((r) => r.survey?.answers?.[i] ?? null)))}</span>
                </div>
              ))}
              {surveyed.some((r) => r.survey?.comment) && (
                <>
                  <h3 className="pt-2 text-sm font-bold">Пожелания</h3>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-lab-text-muted">
                    {surveyed
                      .filter((r) => r.survey?.comment)
                      .map((r) => (
                        <li key={r.id}>{r.survey!.comment}</li>
                      ))}
                  </ul>
                </>
              )}
            </section>
          )}

          <section className="glass overflow-x-auto rounded-3xl p-5">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-lab-text-muted">
                <tr>
                  <th className="py-2 pr-3">Код</th>
                  <th className="pr-3">Класс</th>
                  <th className="pr-3 text-right">Вход</th>
                  <th className="pr-3 text-right">Итог</th>
                  <th className="pr-3 text-right">Уроков</th>
                  <th className="text-right">Дней</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id} className="border-t border-white/5">
                    <td className="py-2 pr-3 font-chem">{r.id}</td>
                    <td className="pr-3">{r.group}</td>
                    <td className="pr-3 text-right tabular-nums">{fmt(pct(r.pre), '%')}</td>
                    <td className="pr-3 text-right tabular-nums">{fmt(pct(r.post), '%')}</td>
                    <td className="pr-3 text-right tabular-nums">{r.usage?.lessons ?? '—'}</td>
                    <td className="text-right tabular-nums">{r.usage?.activeDays ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <Button variant="ghost" className="self-start" onClick={() => downloadText('reagiruy-aprobaciya.csv', toCsv(records), 'text/csv')}>
            <Download size={18} /> Таблица для Excel
          </Button>
        </>
      )}
    </div>
  )
}
