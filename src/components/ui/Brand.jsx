import Icon from '@/components/ui/Icon'

export default function Brand({ subtitle = 'Backoffice Portal', compact = false, invert = false }) {
  return (
    <div className="flex items-center gap-space-sm min-w-0">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${invert ? 'bg-primary-container text-on-primary-container shadow-sm' : 'bg-primary text-on-primary'}`}>
        <Icon name="local_cafe" className="text-[20px]" />
      </span>
      {!compact && (
        <span className="flex min-w-0 flex-col">
          <span className={`truncate text-title-md font-bold leading-tight ${invert ? 'text-inverse-on-surface' : 'text-on-surface'}`}>
            Kopi Ruang Tenang
          </span>
          <span className={`truncate text-label-sm tracking-wide ${invert ? 'text-outline-variant' : 'text-on-surface-variant'}`}>
            {subtitle}
          </span>
        </span>
      )}
    </div>
  )
}
