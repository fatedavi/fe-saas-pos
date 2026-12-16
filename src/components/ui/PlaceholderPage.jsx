import Card from '@/components/ui/Card'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'

export default function PlaceholderPage({ eyebrow, title, description, notes = [], actions }) {
  return (
    <div className="animate-fade-up">
      <PageHeader eyebrow={eyebrow} title={title} description={description} actions={actions} />

      <Card className="border-2 border-dashed border-outline-variant/60 bg-surface-container-low/60 shadow-none">
        <div className="flex flex-col items-center px-4 py-10 text-center">
          <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-container/30 text-primary">
            <Icon name="layers" className="text-[26px]" />
          </span>
          <h2 className="text-headline-sm">{title} siap diisi</h2>
          <p className="mt-1 max-w-lg text-body-sm text-on-surface-variant">
            Shell layout, guard role, dan route sudah aktif. Komponen visual final akan mengikuti desain baru.
          </p>
        </div>

        {notes.length > 0 && (
          <ul className="mx-auto mb-4 grid max-w-2xl gap-2 sm:grid-cols-2">
            {notes.map((note) => (
              <li key={note} className="flex items-start gap-2 rounded-2xl bg-surface-container-lowest px-3.5 py-3 ring-1 ring-outline-variant/30">
                <Icon name="check_circle" className="mt-0.5 text-[17px] text-secondary" />
                <span className="text-body-sm text-on-surface-variant">{note}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
