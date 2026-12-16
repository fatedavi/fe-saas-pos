import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import Icon from '@/components/ui/Icon'

const ToastContext = createContext(null)

const toneStyles = {
  info: 'bg-inverse-surface text-inverse-on-surface',
  success: 'bg-secondary text-on-secondary',
  error: 'bg-error text-on-error',
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const notify = useCallback((message, tone = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => dismiss(id), 3200)
    return id
  }, [dismiss])

  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-strong animate-toast-in ${toneStyles[toast.tone] || toneStyles.info}`}
          >
            <Icon name={toast.tone === 'error' ? 'error' : 'check_circle'} className="text-[19px]" />
            <span className="text-label-md">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast harus dipakai di dalam ToastProvider')
  }
  return context
}
