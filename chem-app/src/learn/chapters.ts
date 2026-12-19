// Главы и уроки тренажёра. Теория короткая и сверена со школьной программой.
import type { Chapter } from '../types'
import { collectUnique } from './random'
import * as g from './generators/elements'
import * as f from './generators/formulas'
import * as r from './generators/reactions'

const chapter1: Chapter = {
  id: 'elements',
  title: 'Элементы и таблица',
  subtitle: 'Символы, номера, массы и семейства',
  accent: 'violet',
  lessons: [
    {
      id: 'basic-symbols',
      code: 'H',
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
      code: 'Fe',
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
      code: 'Z',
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
      code: 'Ar',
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
      code: 'Cl',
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

const chapter2: Chapter = {
  id: 'formulas',
  title: 'Валентность и формулы',
  subtitle: 'Формулы по валентности, соли, молярная масса',
  accent: 'cyan',
  lessons: [
    {
      id: 'valence',
      code: 'II',
      title: 'Валентность',
      size: 8,
      theory: {
        title: 'Что такое валентность',
        paragraphs: [
          '**Валентность** — способность атома образовывать определённое число химических связей. Её записывают римскими цифрами.',
          'Постоянная валентность: **H — I**, **O — II**, Na и K — I, Mg, Ca, Zn — II, Al — III. У многих элементов она переменная: Fe — II или III, S — II, IV или VI.',
          'В соединении из двух элементов единиц валентности у них поровну. В Fe2O3: 3 · II = 6, значит у двух атомов железа по 6 : 2 = III.',
        ],
        examples: [
          { big: 'H2O', caption: 'H — I, O — II' },
          { big: 'CO2', caption: 'C — IV' },
          { big: 'Fe2O3', caption: 'Fe — III' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => f.valenceOf(), () => f.valenceOf(), () => f.formulaByName()], n),
    },
    {
      id: 'build-by-valence',
      code: 'P2O5',
      title: 'Собери формулу',
      size: 8,
      theory: {
        title: 'Формула по валентности',
        paragraphs: [
          'Чтобы составить формулу, запиши символы и их валентности.',
          'Найди **наименьшее общее кратное** (НОК) валентностей. Раздели НОК на валентность каждого элемента — получатся **индексы**.',
          'Пример: P(V) и O(II). НОК = 10, у фосфора 10 : 5 = 2, у кислорода 10 : 2 = 5. Формула — P2O5.',
        ],
        examples: [
          { big: 'Al2O3', caption: 'НОК(III, II) = 6' },
          { big: 'P2O5', caption: 'НОК(V, II) = 10' },
          { big: 'CaCl2', caption: 'НОК(II, I) = 2' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => f.buildFormulaByValence(), () => f.buildFormulaByValence(), () => f.formulaByName()], n),
    },
    {
      id: 'salts',
      code: 'SO4',
      title: 'Формулы солей',
      size: 8,
      theory: {
        title: 'Соли и гидроксиды из ионов',
        paragraphs: [
          'Соли и гидроксиды состоят из **ионов**: положительных (Na^+, Ca^2+, Al^3+) и отрицательных (Cl^-, SO4^2-, PO4^3-, OH^-).',
          'Вещество в целом **электронейтрально**: сумма зарядов равна нулю. Индексы находят так же, через НОК зарядов.',
          'Если сложный ион повторяется больше одного раза, его берут **в скобки**: Al2(SO4)3, Ca(OH)2.',
        ],
        examples: [
          { big: 'NaCl', caption: 'хлорид натрия' },
          { big: 'Ca(OH)2', caption: 'гидроксид кальция' },
          { big: 'Al2(SO4)3', caption: 'сульфат алюминия' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => f.buildSalt()], n),
    },
    {
      id: 'molar-mass',
      code: 'M',
      title: 'Молярная масса',
      size: 8,
      theory: {
        title: 'Молярная масса',
        paragraphs: [
          '**Молярная масса** M — масса одного моля вещества. Единица — **г/моль**.',
          'Численно она равна сумме относительных атомных масс всех атомов в формуле. Индекс показывает, сколько раз сложить массу атома.',
          'M(H2SO4) = 2 · 1 + 32 + 4 · 16 = 98 г/моль.',
        ],
        examples: [
          { big: 'H2O', caption: '18 г/моль' },
          { big: 'CO2', caption: '44 г/моль' },
          { big: 'NaCl', caption: '58,5 г/моль' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => f.molarMassInput(), () => f.molarMassChoice()], n),
    },
    {
      id: 'mass-fraction',
      code: 'ω',
      title: 'Массовая доля',
      size: 6,
      theory: {
        title: 'Массовая доля элемента',
        paragraphs: [
          '**Массовая доля** ω показывает, какая часть массы вещества приходится на элемент.',
          'ω(Э) = n · Ar(Э) : M(вещества) · 100%, где n — число атомов элемента в формуле.',
          'Пример: ω(O) в H2O = 16 : 18 · 100% ≈ 88,9%.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => f.massFractionChoice()], n),
    },
  ],
}

const chapter3: Chapter = {
  id: 'reactions',
  title: 'Уравнения реакций',
  subtitle: 'Коэффициенты и типы реакций',
  accent: 'amber',
  lessons: [
    {
      id: 'coefficients',
      code: '2H2',
      title: 'Коэффициенты',
      size: 6,
      theory: {
        title: 'Закон сохранения массы',
        paragraphs: [
          'В реакции атомы не исчезают и не появляются — они только перегруппировываются. Это **закон сохранения массы веществ** (М. В. Ломоносов, А. Лавуазье).',
          'Поэтому атомов каждого элемента слева и справа должно быть поровну. Уравнивают **коэффициентами** — числами перед формулами. Коэффициент умножает все атомы в формуле.',
          '**Индексы менять нельзя**: H2O2 — это уже другое вещество, а не вода.',
        ],
        examples: [
          { big: '2H2', caption: '4 атома H' },
          { big: 'O2', caption: '2 атома O' },
          { big: '2H2O', caption: '4 H и 2 O' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => r.balanceEasy(), () => r.balanceEasy(), () => r.coefficientOf()], n),
    },
    {
      id: 'coefficients-hard',
      code: '4Al',
      title: 'Коэффициенты посложнее',
      size: 6,
      theory: {
        title: 'Как уравнивать сложные реакции',
        paragraphs: [
          'Начинай с элемента, которого больше всего атомов, или с того, что встречается в одном веществе с каждой стороны.',
          'Кислород и водород обычно уравнивают **в последнюю очередь**.',
          'Если получилось нечётное число атомов там, где нужно чётное, удвой коэффициенты: 4Al + 3O2 → 2Al2O3.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => r.balanceHard(), () => r.balanceHard(), () => r.coefficientOf()], n),
    },
    {
      id: 'reaction-types',
      code: 'AB',
      title: 'Типы реакций',
      size: 8,
      theory: {
        title: 'Четыре типа реакций',
        paragraphs: [
          '**Соединения**: из нескольких веществ — одно. A + B → AB.',
          '**Разложения**: из одного вещества — несколько. AB → A + B.',
          '**Замещения**: простое вещество замещает атомы в сложном. A + BC → AC + B.',
          '**Обмена**: два сложных вещества обмениваются частями. AB + CD → AD + CB.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => r.reactionType()], n),
    },
  ],
}

/** Следующие главы плана: показываются на карте, но пока закрыты */
const upcoming: Chapter[] = [
  { id: 'classes', title: 'Классы веществ', subtitle: 'Оксиды, кислоты, основания, соли', accent: 'green', lessons: [], comingSoon: true },
  { id: 'solutions', title: 'Растворы и pH', subtitle: 'Среда раствора и индикаторы', accent: 'cyan', lessons: [], comingSoon: true },
  { id: 'organic', title: 'Органическая химия', subtitle: 'Углеводороды и функциональные группы', accent: 'flame', lessons: [], comingSoon: true },
]

export const CHAPTERS: Chapter[] = [chapter1, chapter2, chapter3, ...upcoming]

export function findLesson(chapterId: string, lessonId: string) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  const lesson = chapter?.lessons.find((l) => l.id === lessonId)
  return chapter && lesson ? { chapter, lesson } : null
}

/** Ключ урока для хранения прогресса */
export const lessonKey = (chapterId: string, lessonId: string) => `${chapterId}/${lessonId}`
