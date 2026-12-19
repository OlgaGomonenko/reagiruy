interface SubstanceSelectProps {
  id: string
  label: string
  substances: string[]
  value: string
  onChange: (value: string) => void
}

/** Выпадающий список для выбора одного из веществ, участвующих в реакции */
export default function SubstanceSelect({ id, label, substances, value, onChange }: SubstanceSelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-lab-text-muted">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-lab-border bg-lab-surface-2 px-4 py-3 text-lab-text focus:border-lab-violet focus:outline-none"
      >
        <option value="">— выберите вещество —</option>
        {substances.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  )
}
