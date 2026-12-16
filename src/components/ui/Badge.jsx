const tones = {
  primary: 'bg-primary-container/30 text-on-primary-container',
  secondary: 'bg-secondary-container/60 text-on-secondary-container',
  tertiary: 'bg-tertiary-container/30 text-on-tertiary-container',
  neutral: 'bg-surface-container text-on-surface-variant',
  error: 'bg-error-container text-on-error-container',
  dark: 'bg-inverse-surface text-inverse-on-surface',
}

export default function Badge({ children, tone = 'neutral', dot = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-label-sm font-bold ${tones[tone] || tones.neutral} ${className}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
