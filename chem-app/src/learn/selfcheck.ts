// Самопроверка учебных данных. В приложение не входит; запуск из консоли dev-сервера:
//   const m = await import('/src/learn/selfcheck.ts'); m.runSelfCheck()
// Возвращает список найденных проблем (пустой — всё в порядке).
import { gcdAll, isBalanced, parseFormula, sideCounts } from './chem'
import { BINARY, SALTS, assemble, saltParts, CALC_SUBSTANCES } from './generators/formulas'
import { EQUATIONS } from './generators/reactions'
import { ACIDS, ACID_OXIDES, BASES, BASIC_OXIDES } from './generators/classes'
import { ALKANES, COMBUSTION, ORGANIC } from './generators/organic'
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

  // Классы веществ: формулы разбираются и состав соответствует классу
  for (const x of [...BASIC_OXIDES, ...ACID_OXIDES]) {
    const c = parseFormula(x.formula)
    if (Object.keys(c).length !== 2 || !c.O) problems.push(`${x.formula}: не оксид`)
  }
  for (const a of ACIDS) {
    const c = parseFormula(a.formula)
    if (c.H !== a.basicity) problems.push(`${a.formula}: основность ${a.basicity}, а атомов H ${c.H}`)
    if (Boolean(c.O) !== a.oxygen) problems.push(`${a.formula}: признак кислорода`)
    if (!a.residue.endsWith(`^${a.basicity > 1 ? a.basicity : ''}-`)) problems.push(`${a.formula}: заряд остатка ${a.residue}`)
  }
  for (const b of BASES) if (!b.formula.includes('OH')) problems.push(`${b.formula}: нет OH`)

  // Органика: алканы по формуле CnH2n+2, все формулы разбираются
  for (const a of ALKANES) {
    const c = parseFormula(a.formula)
    if (c.C !== a.n || c.H !== 2 * a.n + 2) problems.push(`${a.formula}: не алкан`)
  }
  for (const x of ORGANIC) {
    const c = parseFormula(x.formula)
    const hc = Object.keys(c).length === 2
    if (x.klass === 'алкены' && (!hc || c.H !== 2 * c.C)) problems.push(`${x.formula}: не алкен`)
    if (x.klass === 'алкины' && (!hc || c.H !== 2 * c.C - 2)) problems.push(`${x.formula}: не алкин`)
  }

  // Уравнения: сбалансированы, коэффициенты наименьшие и помещаются в счётчик (до 9)
  for (const e of [...EQUATIONS, ...COMBUSTION]) {
    if (Math.max(...e.coefs) > 9) problems.push(`${e.left.join(' + ')}: коэффициент больше 9`)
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
