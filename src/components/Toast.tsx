'use client'

import { Check, X } from 'lucide-react'
import { useEffect } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])
  
  return (
    <div className="fixed bottom-4 right-4 bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-lg px-4 py-3 shadow-lg flex items-center gap-3 animate-in slide-in-from-bottom-2 fade-in duration-150">
      {type === 'success' ? (
        <Check className="w-4 h-4 text-[var(--color-success)]" />
      ) : (
        <X className="w-4 h-4 text-[var(--color-error)]" />
      )}
      <span className="text-[13px] font-medium text-[var(--text-primary)]">{message}</span>
      <button 
        onClick={onClose}
        className="ml-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  )
}