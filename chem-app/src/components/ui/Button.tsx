import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'violet' | 'danger' | 'ghost'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-lab-green text-[#03231a] shadow-[0_4px_0_0_var(--color-lab-green-dark)] hover:brightness-110',
  violet: 'bg-lab-violet text-white shadow-[0_4px_0_0_var(--color-lab-violet-dark)] hover:brightness-110',
  danger: 'bg-lab-acid text-[#2a0606] shadow-[0_4px_0_0_var(--color-lab-acid-dark)] hover:brightness-110',
  ghost: 'glass text-lab-text shadow-[0_4px_0_0_rgb(255_255_255/0.08)] hover:bg-white/8',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  block?: boolean
}

/** «Нажимаемая» кнопка с объёмной тенью: при нажатии опускается вниз */
export default function Button({ variant = 'primary', block = false, className = '', ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold tracking-wide uppercase transition-[transform,box-shadow,filter] duration-100 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:bg-lab-surface-2 disabled:text-lab-text-muted disabled:shadow-[0_4px_0_0_var(--color-lab-border)] disabled:active:translate-y-0 ${
        VARIANTS[variant]
      } ${block ? 'w-full' : ''} ${className}`}
    />
  )
}
