// Главы и уроки тренажёра. Теория короткая и сверена со школьной программой.
import type { Chapter } from '../types'
import { collectUnique } from './random'
import * as g from './generators/elements'
import * as f from './generators/formulas'
import * as r from './generators/reactions'
import * as k from './generators/classes'
import * as sol from './generators/solutions'
import * as o from './generators/organic'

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

const chapter4: Chapter = {
  id: 'classes',
  title: 'Классы веществ',
  subtitle: 'Оксиды, кислоты, основания, соли',
  accent: 'green',
  lessons: [
    {
      id: 'oxides',
      code: 'CaO',
      title: 'Оксиды',
      size: 8,
      theory: {
        title: 'Оксиды',
        paragraphs: [
          '**Оксиды** — сложные вещества из двух элементов, один из которых кислород со степенью окисления −2.',
          '**Основные оксиды** образуют металлы: Na2O, CaO, CuO. Им соответствуют основания.',
          '**Кислотные оксиды** образуют неметаллы: CO2, SO3, P2O5. Им соответствуют кислоты: SO3 — H2SO4.',
          'Название: «оксид» + элемент в родительном падеже + валентность, если она переменная: оксид железа(III).',
        ],
        examples: [
          { big: 'CaO', caption: 'основный' },
          { big: 'SO3', caption: 'кислотный' },
          { big: 'P2O5', caption: 'кислотный' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => k.oxideType(), () => k.oxideName(), () => k.klassOf('оксид')], n),
    },
    {
      id: 'acids',
      code: 'HNO3',
      title: 'Кислоты',
      size: 8,
      theory: {
        title: 'Кислоты',
        paragraphs: [
          '**Кислоты** — сложные вещества из атомов водорода, способных замещаться на металл, и **кислотного остатка**.',
          'Заряд кислотного остатка равен числу атомов водорода: H2SO4 → SO4^2-, H3PO4 → PO4^3-.',
          'По числу атомов водорода кислоты бывают **одноосновные** (HCl), **двухосновные** (H2SO4) и **трёхосновные** (H3PO4).',
          'Бывают **кислородсодержащие** (HNO3) и **бескислородные** (HCl, H2S).',
        ],
        examples: [
          { big: 'HCl', caption: 'соляная' },
          { big: 'H2SO4', caption: 'серная' },
          { big: 'H3PO4', caption: 'фосфорная' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => k.acidName(), () => k.acidBasicity(), () => k.acidResidue(), () => k.acidOxygen()], n),
    },
    {
      id: 'bases',
      code: 'OH',
      title: 'Основания',
      size: 8,
      theory: {
        title: 'Основания',
        paragraphs: [
          '**Основания** — сложные вещества из атома металла и одной или нескольких **гидроксогрупп** OH.',
          'Число групп OH равно валентности металла: NaOH, Ba(OH)2, Fe(OH)3.',
          'Растворимые в воде основания называют **щелочами**: NaOH, KOH, Ba(OH)2. Остальные нерастворимые: Cu(OH)2, Fe(OH)3.',
        ],
        examples: [
          { big: 'NaOH', caption: 'щёлочь' },
          { big: 'Ba(OH)2', caption: 'щёлочь' },
          { big: 'Cu(OH)2', caption: 'нерастворимое' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => k.baseType(), () => k.baseName(), () => k.klassOf('основание')], n),
    },
    {
      id: 'salts-names',
      code: 'NaCl',
      title: 'Соли',
      size: 8,
      theory: {
        title: 'Соли',
        paragraphs: [
          '**Соли** — сложные вещества из атомов металла (или иона аммония NH4^+) и кислотного остатка.',
          'Название соли: название остатка + металл в родительном падеже: Cl — **хлорид**, NO3 — **нитрат**, SO4 — **сульфат**, CO3 — **карбонат**, PO4 — **фосфат**, S — **сульфид**.',
          'Если валентность металла переменная, её указывают: FeCl3 — хлорид железа(III).',
        ],
        examples: [
          { big: 'NaCl', caption: 'хлорид натрия' },
          { big: 'CaCO3', caption: 'карбонат кальция' },
          { big: 'CuSO4', caption: 'сульфат меди(II)' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => k.saltName(), () => k.saltName(), () => k.anionByName()], n),
    },
    {
      id: 'classify',
      code: 'ABC',
      title: 'Определи класс',
      size: 8,
      theory: {
        title: 'Как узнать класс по формуле',
        paragraphs: [
          'Два элемента, один из них O — **оксид**.',
          'Начинается с H, дальше кислотный остаток — **кислота**.',
          'Металл и группы OH — **основание**.',
          'Металл (или NH4) и кислотный остаток — **соль**.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => k.klassOf(), () => k.findKlass()], n),
    },
  ],
}

const chapter5: Chapter = {
  id: 'solutions',
  title: 'Растворы и pH',
  subtitle: 'Среда раствора, индикаторы, массовая доля',
  accent: 'cyan',
  lessons: [
    {
      id: 'ph-scale',
      code: '7',
      title: 'Шкала pH',
      size: 8,
      theory: {
        title: 'Водородный показатель',
        paragraphs: [
          '**pH** показывает, кислая среда у раствора или щелочная. Шкала идёт от 0 до 14.',
          'pH < 7 — среда **кислая**, pH = 7 — **нейтральная**, pH > 7 — **щелочная**.',
          'Чем дальше pH от 7, тем сильнее выражена среда: у соляной кислоты pH около 1, у раствора NaOH — около 13.',
        ],
        examples: [
          { big: '2', caption: 'лимонный сок' },
          { big: '7', caption: 'чистая вода' },
          { big: '10', caption: 'мыльный раствор' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => sol.mediumByPh(), () => sol.substanceMedium(), () => sol.substanceMedium()], n),
    },
    {
      id: 'indicators',
      code: 'pH',
      title: 'Индикаторы',
      size: 8,
      theory: {
        title: 'Индикаторы',
        paragraphs: [
          '**Индикаторы** меняют цвет в зависимости от среды раствора.',
          '**Лакмус**: в кислой среде красный, в нейтральной фиолетовый, в щелочной синий.',
          '**Фенолфталеин**: в кислой и нейтральной бесцветный, в щелочной малиновый.',
          '**Метилоранж**: в кислой среде красный, в щелочной жёлтый.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => sol.mediumByIndicator(), () => sol.mediumByIndicator(), () => sol.indicatorColor()], n),
    },
    {
      id: 'solution-medium',
      code: 'H+',
      title: 'Кислоты и щёлочи в растворе',
      size: 6,
      theory: {
        title: 'Откуда берётся среда',
        paragraphs: [
          'Кислоты в растворе дают ионы водорода H^+ — среда **кислая**.',
          'Щёлочи дают гидроксид-ионы OH^- — среда **щелочная**.',
          'Соли сильной кислоты и щёлочи (NaCl, KNO3, Na2SO4) среду не меняют — она **нейтральная**.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => sol.solutionMedium()], n),
    },
    {
      id: 'solute-fraction',
      code: 'ω%',
      title: 'Массовая доля в растворе',
      size: 6,
      theory: {
        title: 'Массовая доля растворённого вещества',
        paragraphs: [
          '**Массовая доля** ω показывает, какую часть массы раствора составляет растворённое вещество.',
          'ω = m(вещества) : m(раствора) · 100%. Масса раствора — это вещество плюс вода.',
          'Пример: 20 г соли в 180 г воды. m(раствора) = 200 г, ω = 20 : 200 · 100% = 10%.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => sol.soluteFraction(), () => sol.soluteMass()], n),
    },
  ],
}

const chapter6: Chapter = {
  id: 'organic',
  title: 'Органическая химия',
  subtitle: 'Углеводороды, спирты, кислоты, горение',
  accent: 'flame',
  lessons: [
    {
      id: 'alkanes',
      code: 'CH4',
      title: 'Алканы',
      size: 8,
      theory: {
        title: 'Гомологический ряд алканов',
        paragraphs: [
          '**Алканы** — углеводороды, в которых все связи одинарные. Общая формула CₙH₂ₙ₊₂.',
          'Соседние алканы отличаются на группу CH2 — это **гомологический ряд**.',
          'Названия: метан, этан, пропан, бутан, а дальше по греческим числительным: пентан (5), гексан (6), гептан (7), октан (8), нонан (9), декан (10).',
        ],
        examples: [
          { big: 'CH4', caption: 'метан' },
          { big: 'C2H6', caption: 'этан' },
          { big: 'C3H8', caption: 'пропан' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => o.alkaneName(), () => o.alkaneFormula(), () => o.alkaneHydrogens()], n),
    },
    {
      id: 'organic-classes',
      code: 'C=C',
      title: 'Классы органических веществ',
      size: 8,
      theory: {
        title: 'Классы органических веществ',
        paragraphs: [
          '**Алканы** CₙH₂ₙ₊₂ — только одинарные связи. **Алкены** CₙH₂ₙ — одна двойная связь. **Алкины** CₙH₂ₙ₋₂ — одна тройная.',
          '**Спирты** содержат группу −OH: этанол C2H5OH.',
          '**Карбоновые кислоты** содержат группу −COOH: уксусная кислота CH3COOH.',
        ],
        examples: [
          { big: 'C2H4', caption: 'этилен' },
          { big: 'C2H5OH', caption: 'этанол' },
          { big: 'CH3COOH', caption: 'уксусная' },
        ],
      },
      makeQuestions: (n) => collectUnique([() => o.organicClass(), () => o.organicClass(), () => o.generalFormula()], n),
    },
    {
      id: 'combustion',
      code: 'CO2',
      title: 'Горение',
      size: 6,
      theory: {
        title: 'Горение органических веществ',
        paragraphs: [
          'При полном сгорании веществ из углерода и водорода образуются **углекислый газ CO2 и вода H2O**.',
          'Уравнивают по порядку: сначала углерод, потом водород, **кислород в последнюю очередь**.',
          'Если кислорода справа нечётное число атомов, удвой все коэффициенты: 2C2H6 + 7O2 → 4CO2 + 6H2O.',
        ],
      },
      makeQuestions: (n) => collectUnique([() => o.balanceCombustion(), () => o.balanceCombustion(), () => o.combustionProducts()], n),
    },
  ],
}

export const CHAPTERS: Chapter[] = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6]

export function findLesson(chapterId: string, lessonId: string) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  const lesson = chapter?.lessons.find((l) => l.id === lessonId)
  return chapter && lesson ? { chapter, lesson } : null
}

/** Ключ урока для хранения прогресса */
export const lessonKey = (chapterId: string, lessonId: string) => `${chapterId}/${lessonId}`
