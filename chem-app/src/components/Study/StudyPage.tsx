import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, ClipboardCopy, Download, FlaskConical } from 'lucide-react'
import { setStudyGroup, useProgress } from '../../learn/progress'
import { buildRecord, downloadText, pct } from '../../learn/study'
import { plural } from '../../learn/plural'
import Button from '../ui/Button'
import Mascot from '../ui/Mascot'

function Step({ n, title, done, children }: { n: number; title: string; done: boolean; children: ReactNode }) {
  return (
    <section className="glass flex gap-4 rounded-3xl p-5">
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${
          done ? 'bg-lab-green text-[#03231a]' : 'bg-white/8 text-lab-text-muted'
        }`}
      >
        {done ? <Check size={18} strokeWidth={3} /> : n}
      </span>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
        <h2 className="font-display font-bold">{title}</h2>
        {children}
      </div>
    </section>
  )
}

const dateRu = (day: string) => day.split('-').reverse().join('.')

/** Маршрут /study — шаги апробации для ученика: тесты, анкета, отправка результата */
export default function StudyPage() {
  const progress = useProgress()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)
  const pre = progress.study.checks.find((c) => c.kind === 'pre') ?? null
  const post = progress.study.checks.find((c) => c.kind === 'post') ?? null
  const studied = Object.values(progress.lessons).filter((l) => !l.skipped).length
  const record = JSON.stringify(buildRecord(progress))
  const prePct = pct(pre)
  const postPct = pct(post)

  async function copy() {
    try {
      await navigator.clipboard.writeText(record)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Буфер обмена недоступен — остаётся кнопка «Скачать»
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <div className="glass flex items-center gap-4 rounded-[2rem] p-5">
        <Mascot mood="experiment" className="h-24 w-24 shrink-0" />
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-xl font-bold">Апробация</h1>
          <p className="text-sm text-lab-text-muted">
            Помоги проверить, работает ли тренажёр. Всё анонимно: вместо имени — код{' '}
            <span className="font-chem text-lab-text">{progress.study.participant}</span>.
          </p>
        </div>
      </div>

      <label className="flex items-center gap-3 px-1 text-sm text-lab-text-muted">
        Класс (не обязательно)
        <input
          value={progress.study.group}
          onChange={(e) => setStudyGroup(e.target.value.slice(0, 10))}
          placeholder="10А"
          maxLength={10}
          className="w-24 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-lab-text outline-none focus:border-lab-violet"
        />
      </label>

      <Step n={1} title="Входной тест" done={Boolean(pre)}>
        <p className="text-sm text-lab-text-muted">12 заданий по всем главам, без подсказок. Отвечай сам — это точка отсчёта.</p>
        {pre && (
          <p className="text-sm">
            Результат: <b>{pre.correct} из {pre.total}</b> ({prePct}%), {dateRu(pre.day)}
          </p>
        )}
        {!post && (
          <Button variant={pre ? 'ghost' : 'primary'} onClick={() => navigate('/check/pre')}>
            {pre ? 'Пройти заново' : 'Начать тест'}
          </Button>
        )}
      </Step>

      <Step n={2} title="Занимайся 5–7 дней" done={progress.activeDays >= 5}>
        <p className="text-sm text-lab-text-muted">
          По 5–10 минут в день: уроки на «Пути» и «Повторение». Сейчас: {progress.activeDays}{' '}
          {plural(progress.activeDays, ['день', 'дня', 'дней'])}, {studied} {plural(studied, ['урок', 'урока', 'уроков'])}.
        </p>
      </Step>

      <Step n={3} title="Итоговый тест" done={Boolean(post)}>
        <p className="text-sm text-lab-text-muted">Такой же тест, задания другие. Пройди его в конце недели.</p>
        {post && (
          <p className="text-sm">
            Результат: <b>{post.correct} из {post.total}</b> ({postPct}%)
            {prePct !== null && postPct !== null && (
              <span className={postPct >= prePct ? 'text-lab-green-light' : 'text-lab-acid'}>
                {' '}
                · {postPct >= prePct ? '+' : '−'}
                {Math.abs(postPct - prePct)} п. п. к входному
              </span>
            )}
          </p>
        )}
        <Button variant={post ? 'ghost' : 'primary'} disabled={!pre} onClick={() => navigate('/check/post')}>
          {post ? 'Пройти заново' : 'Начать тест'}
        </Button>
      </Step>

      <Step n={4} title="Анкета" done={Boolean(progress.study.survey)}>
        <p className="text-sm text-lab-text-muted">Шесть коротких вопросов о том, как тебе занималось.</p>
        <Button variant={progress.study.survey ? 'ghost' : 'violet'} onClick={() => navigate('/study/survey')}>
          {progress.study.survey ? 'Изменить ответы' : 'Заполнить'}
        </Button>
      </Step>

      <Step n={5} title="Отправь результат" done={false}>
        <p className="text-sm text-lab-text-muted">
          Скопируй строку и отправь организатору (например, в чат класса) или скачай файл. В ней только код, класс, баллы и ответы анкеты.
        </p>
        <code className="block w-full overflow-x-auto rounded-xl bg-black/30 p-3 text-xs whitespace-nowrap text-lab-text-muted">{record}</code>
        <div className="flex flex-wrap gap-3">
          <Button onClick={copy}>
            {copied ? <Check size={18} strokeWidth={3} /> : <ClipboardCopy size={18} />} {copied ? 'Скопировано' : 'Скопировать'}
          </Button>
          <Button variant="ghost" onClick={() => downloadText(`reagiruy-${progress.study.participant}.json`, record, 'application/json')}>
            <Download size={18} /> Скачать
          </Button>
        </div>
      </Step>

      <Link to="/study/summary" className="flex items-center gap-2 self-center py-2 text-sm font-bold text-lab-cyan-light hover:underline">
        <FlaskConical size={16} /> Для организатора: сводка по классу
      </Link>
    </div>
  )
}
