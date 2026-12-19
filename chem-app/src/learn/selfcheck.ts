// Самопроверка учебных данных. В приложение не входит; запуск из консоли dev-сервера:
//   const m = await import('/src/learn/selfcheck.ts'); m.runSelfCheck()
// Возвращает список найденных проблем (пустой — всё в порядке).
import { gcdAll, isBalanced, parseFormula, sideCounts } from './chem'
import { BINARY, SALTS, assemble, saltParts, CALC_SUBSTANCES } from './generators/formulas'
import { EQUATIONS } from './generators/reactions'
import { CHAPTERS } from './chapters'

export function runSelfCheck(): string[] {
  const problems: string[] = []

  // Бинарные соединения: формула совпадает с атомами, валентности сходятся, индексы несократимы
  for (const b of BINARY) {
    const counts = parseFormula(b.formula)
    for (const [s, n] of b.atoms) if (counts[s] !== n) problems.push(`${b.formula}: у ${s} в формуле ${counts[s]}, в данных ${n}`)
    const [[, n1, v1], [, n2, v2]] = b.atoms
    if (n1 * v1 !== n2 * v2) problems.push(`${b.formula}: валентности не сходятся`)
    if (gcdAll([n1, n2]) !== 1) problems.push(`${b.formula}: индексы можно сократить`)
    if (assemble(b.atoms.map(([s]) => ({ text: s })), [n1, n2]) !== b.formula) problems.push(`${b.formula}: сборка формулы не совпадает`)
  }

  // Соли: сумма зарядов равна нулю, формула разбирается
  for (const { c, a } of SALTS) {
    const s = saltParts(c, a)
    if (s.answer[0] * c.charge !== s.answer[1] * a.charge) problems.push(`${s.formula}: заряды не сходятся`)
    try {
      parseFormula(s.formula)
    } catch (e) {
      problems.push(String(e))
    }
  }

  for (const f of CALC_SUBSTANCES) {
    try {
      parseFormula(f)
    } catch (e) {
      problems.push(String(e))
    }
  }

  // Уравнения: сбалансированы и коэффициенты наименьшие
  for (const e of EQUATIONS) {
    if (e.coefs.length !== e.left.length + e.right.length) problems.push(`${e.left.join('+')}: число коэффициентов`)
    else if (!isBalanced(e.left, e.right, e.coefs)) {
      problems.push(`Не сбалансировано: ${e.left.join(' + ')} → ${e.right.join(' + ')} ${JSON.stringify([sideCounts(e.left, e.coefs), e.coefs])}`)
    } else if (gcdAll(e.coefs) !== 1) problems.push(`Коэффициенты можно сократить: ${e.left.join(' + ')}`)
  }

  // Каждый урок генерирует нужное число заданий без повторов
  for (const ch of CHAPTERS) {
    for (const l of ch.lessons) {
      for (let run = 0; run < 20; run++) {
        const qs = l.makeQuestions(l.size)
        if (qs.length !== l.size) problems.push(`${ch.id}/${l.id}: ${qs.length} заданий из ${l.size}`)
        if (new Set(qs.map((q) => q.id)).size !== qs.length) problems.push(`${ch.id}/${l.id}: повторы`)
        for (const q of qs) {
          if (q.kind === 'choice') {
            if (new Set(q.options).size !== q.options.length) problems.push(`${q.id}: одинаковые варианты`)
            if (q.options.length < 2 || q.correctIndex < 0) problems.push(`${q.id}: нет правильного варианта`)
          }
        }
        if (problems.length > 30) return problems
      }
    }
  }

  return problems
}
