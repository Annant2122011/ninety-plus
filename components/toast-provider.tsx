'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { Check, Info, X } from 'lucide-react'

type Toast = { id: number; message: string; tone: 'success' | 'info' }
type ToastContextValue = { showToast: (message: string, tone?: Toast['tone']) => void }

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const value = useContext(ToastContext)
  if (!value) throw new Error('useToast must be used inside ToastProvider')
  return value
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const showToast = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000)
    setToasts((current) => [...current.slice(-2), { id, message, tone }])
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3000)
  }, [])
  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div aria-live="polite" aria-atomic="false" className="pointer-events-none fixed bottom-5 right-5 z-[120] flex w-[min(92vw,360px)] flex-col gap-2">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-in pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/10 bg-[#141b15]/95 px-4 py-3 shadow-[0_18px_55px_rgba(0,0,0,.55)] backdrop-blur-xl">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-gold">
              {toast.tone === 'success' ? <Check className="size-4" /> : <Info className="size-4" />}
            </span>
            <span className="min-w-0 flex-1 text-sm text-foreground/90">{toast.message}</span>
            <button type="button" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))} className="text-muted-foreground hover:text-foreground" aria-label="Dismiss notification">
              <X className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
