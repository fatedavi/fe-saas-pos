export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        {eyebrow && (
          <span className="text-label-sm font-bold uppercase tracking-wider text-primary">{eyebrow}</span>
        )}
        <h1 className="mt-1 text-headline-lg tracking-tight">{title}</h1>
        {description && (
          <p className="mt-1 max-w-2xl text-body-sm text-on-surface-variant">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
