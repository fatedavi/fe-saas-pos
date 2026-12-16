import Icon from '@/components/ui/Icon'

const variants = {
  primary: 'bg-primary-container text-on-primary-container hover:bg-primary-fixed-dim',
  secondary: 'bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed',
  outline: 'border border-outline-variant/70 bg-surface-container-lowest text-on-surface hover:bg-surface-container',
  ghost: 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
  danger: 'bg-error-container text-error hover:bg-error/10',
}

const sizes = {
  sm: 'h-9 px-3.5 text-label-md',
  md: 'h-11 px-5 text-label-md',
  lg: 'h-12 px-6 text-label-lg',
}

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-full text-label-md font-bold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} className="text-[19px]" />}
      {children}
      {iconRight && <Icon name={iconRight} className="text-[19px]" />}
    </Component>
  )
}
