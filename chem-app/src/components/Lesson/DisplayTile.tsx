import Chem from '../ui/Chem'

/** Крупная «клетка таблицы» с символом элемента или формулой в задании */
export default function DisplayTile({ text }: { text: string }) {
  return (
    <div className="mx-auto grid h-32 min-w-32 place-items-center rounded-3xl border border-white/10 bg-gradient-to-br from-lab-violet/20 via-lab-surface to-lab-cyan/15 px-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_20px_50px_-20px_rgb(168_85_247/0.5)]">
      <span className="inline-block py-2 font-sans text-6xl font-extrabold tracking-tight text-brand"><Chem text={text} />
      </span>
    </div>
  )
}
