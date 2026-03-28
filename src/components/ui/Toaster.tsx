'use client'
import { createContext, useContext, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'
interface Toast { id: string; message: string; type: ToastType }
interface ToastCtx { toast: (message: string, type?: ToastType) => void }

const Ctx = createContext<ToastCtx>({ toast: () => {} })
export const useToast = () => useContext(Ctx)

const icons = { success: CheckCircle, error: AlertCircle, info: Info }
const colors = { success: 'var(--c-green)', error: 'var(--c-danger)', info: 'var(--c-blue)' }

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36)
    setToasts(t => [...t, { id, message, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000)
  }, [])

  return (
    <Ctx.Provider value={{ toast }}>
      <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map(t => {
            const Icon = icons[t.type]
            return (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100 }} className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg"
                style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', minWidth: '280px' }}>
                <Icon size={18} style={{ color: colors[t.type] }} />
                <span className="text-sm flex-1" style={{ color: 'var(--c-text-1)' }}>{t.message}</span>
                <button onClick={() => setToasts(ts => ts.filter(x => x.id !== t.id))}
                  style={{ color: 'var(--c-text-3)' }}><X size={14} /></button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}
