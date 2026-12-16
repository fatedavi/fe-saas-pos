export default function Card({ as: Component = 'section', className = '', children, ...props }) {
  return (
    <Component className={`rounded-3xl bg-surface-container-lowest p-5 shadow-soft ring-1 ring-outline-variant/30 ${className}`} {...props}>
      {children}
    </Component>
  )
}
