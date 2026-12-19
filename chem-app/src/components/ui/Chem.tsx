import { Fragment } from 'react'
import type { ReactNode } from 'react'

/** Похожие на формулу фрагменты: Al2(SO4)3, Fe^3+, M(H2SO4), римские II, IV */
const TOKEN = /((?<![a-zа-яё])(?:\(?[A-Z][a-z]?\d*\)?\d*)+(?:\^\d*[+-])?)/g
/** Валентность римскими цифрами в скобках */
const ROMAN = /(\((?:I|II|III|IV|V|VI|VII|VIII)\))/g
/** Внутри формулы: «^2+» — заряд сверху, цифры после буквы или скобки — индекс снизу */
const INDEX = /\^(\d*[+-])|(?<=[A-Za-z)])(\d+)/g

function formula(token: string, key: number): ReactNode {
  const nodes: ReactNode[] = []
  let last = 0
  let k = 0
  let m: RegExpExecArray | null
  INDEX.lastIndex = 0
  while ((m = INDEX.exec(token))) {
    if (m.index > last) nodes.push(token.slice(last, m.index))
    if (m[1] !== undefined) nodes.push(<sup key={k++}>{m[1].replace('-', '−')}</sup>)
    else nodes.push(<sub key={k++}>{m[2]}</sub>)
    last = m.index + m[0].length
  }
  if (last < token.length) nodes.push(token.slice(last))
  // Шрифт формул различает l и I: Al, Cl не спутать с AI, CI
  return (
    <span key={key} className="font-chem">
      {nodes}
    </span>
  )
}

/**
 * Текст с химическими формулами: H2SO4 → H₂SO₄, SO4^2- → SO₄²⁻.
 * Обычный русский текст и числа («№ 26») остаются как есть.
 */
export default function Chem({ text }: { text: string }) {
  // Сначала откладываем валентность в скобках — (II), (IV): это не символы I и V
  return (
    <>
      {text.split(ROMAN).map((chunk, j) => (
        <Fragment key={j}>{j % 2 === 1 ? chunk : chunk.split(TOKEN).map((part, i) => (i % 2 === 1 ? formula(part, i) : part))}</Fragment>
      ))}
    </>
  )
}
