// Главы и уроки тренажёра. Теория короткая и сверена со школьной программой.
import type { Chapter } from '../types'
import { collectUnique } from './random'
import * as g from './generators/elements'

const chapter1: Chapter = {
  id: 'elements',
  title: 'Элементы и таблица',
  subtitle: 'Символы, номера, массы и семейства',
  accent: 'violet',
  lessons: [
    {
      id: 'basic-symbols',
      title: 'Первые символы',
      size: 8,
      theory: {
        title: 'Химический элемент',
        paragraphs: [
          '**Химический элемент** — вид атомов с одинаковым зарядом ядра.',
          'У каждого элемента есть название и **символ** из одной или двух латинских букв. Первая буква всегда заглавная, вторая — строчная.',
        ],
        examples: [
          { big: 'H', caption: 'водород, «аш»' },
          { big: 'O', caption: 'кислород, «о»' },
          { big: 'Na', caption: 'натрий' },
        ],
      },
      makeQuestions: (n) =>
        collectUnique(
          [() => g.nameBySymbol(g.BASIC), () => g.symbolByName(g.BASIC), () => g.matchSymbols(g.BASIC), () => g.typeSymbol(g.BASIC)],
          n,
        ),
    },
    {
      id: 'latin',
      title: 'Символы и латынь',
      size: 8,
      theory: {
        title: 'Откуда берутся символы',
        paragraphs: [
          'Символы образованы от **латинских названий** элементов. Поэтому символ не всегда похож на русское название.',
          'Например, железо по-латыни — Ferrum, отсюда Fe. А медь — Cuprum, отсюда Cu.',
        ],
        examples: [
          { big: 'Fe', caption: 'Ferrum, железо' },
          { big: 'Cu', caption: 'Cuprum, медь' },
          { big: 'Au', caption: 'Aurum, золото' },
        ],
      },
      makeQuestions: (n) =>
        collectUnique(
          [() => g.symbolByLatin(g.LATIN), () => g.nameBySymbol(g.LATIN), () => g.typeSymbol(g.LATIN), () => g.matchSymbols(g.LATIN)],
          n,
        ),
    },
    {
      id: 'atomic-number',
      title: 'Порядковый номер',
      size: 8,
      theory: {
        title: 'Номер клетки — не просто номер',
        paragraphs: [
          '**Порядковый номер** Z — номер клетки элемента в таблице Менделеева.',
          'Он равен **заряду ядра** атома и числу **протонов** в ядре. В нейтральном атоме электронов столько же, сколько протонов.',
        ],
        examples: [
          { big: '1', caption: 'H: 1 протон' },
          { big: '8', caption: 'O: 8 протонов' },
          { big: '26', caption: 'Fe: 26 протонов' },
        ],
      },
      makeQuestions: (n) =>
        collectUnique(
          [() => g.numberOf(g.SCHOOL), () => g.elementByNumber(g.SCHOOL), () => g.protonsOf(g.SCHOOL)],
          n,
        ),
    },
    {
      id: 'atomic-mass',
      title: 'Атомная масса',
      size: 8,
      theory: {
        title: 'Относительная атомная масса',
        paragraphs: [
          '**Ar** показывает, во сколько раз масса атома больше 1/12 массы атома углерода-12. Единиц измерения у неё нет.',
          'В школьных расчётах Ar **округляют до целых**. Исключение — хлор: Ar(Cl) = 35,5.',
        ],
        examples: [
          { big: '1', caption: 'Ar(H)' },
          { big: '16', caption: 'Ar(O)' },
          { big: '35,5', caption: 'Ar(Cl)' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => g.massOf(g.SCHOOL), () => g.heavier(g.SCHOOL)], n),
    },
    {
      id: 'periods-families',
      title: 'Периоды и семейства',
      size: 8,
      theory: {
        title: 'Как устроена таблица',
        paragraphs: [
          '**Период** — горизонтальный ряд таблицы, их семь. Номер периода равен числу электронных слоёв в атоме.',
          'Есть элементы-«родственники» с похожими свойствами: **щелочные металлы** (Li, Na, K…), **галогены** (F, Cl, Br, I) и **благородные газы** (He, Ne, Ar…).',
          'Металлы занимают большую часть таблицы, неметаллы собраны в правом верхнем углу.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => g.periodOf(g.SCHOOL), () => g.familyOf(), () => g.metalOrNot()], n),
    },
  ],
}

/** Следующие главы плана: показываются на карте, но пока закрыты */
const upcoming: Chapter[] = [
  { id: 'valence', title: 'Валентность и формулы', subtitle: 'Собери формулу по валентности', accent: 'cyan', lessons: [], comingSoon: true },
  { id: 'classes', title: 'Классы веществ', subtitle: 'Оксиды, кислоты, основания, соли', accent: 'green', lessons: [], comingSoon: true },
  { id: 'reactions', title: 'Реакции', subtitle: 'Типы, признаки, коэффициенты', accent: 'amber', lessons: [], comingSoon: true },
  { id: 'solutions', title: 'Растворы и pH', subtitle: 'Среда раствора и индикаторы', accent: 'cyan', lessons: [], comingSoon: true },
  { id: 'organic', title: 'Органическая химия', subtitle: 'Углеводороды и функциональные группы', accent: 'flame', lessons: [], comingSoon: true },
]

export const CHAPTERS: Chapter[] = [chapter1, ...upcoming]

export function findLesson(chapterId: string, lessonId: string) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  const lesson = chapter?.lessons.find((l) => l.id === lessonId)
  return chapter && lesson ? { chapter, lesson } : null
}

/** Ключ урока для хранения прогресса */
export const lessonKey = (chapterId: string, lessonId: string) => `${chapterId}/${lessonId}`
