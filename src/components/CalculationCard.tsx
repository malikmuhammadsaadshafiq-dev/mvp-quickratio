'use client'

import { Trash2, Copy } from 'lucide-react'

interface Calculation {
  id: string
  name: string
  originalWidth: number
  originalHeight: number
  targetRatio: string
  calculatedWidth: number
  calculatedHeight: number
  date: string
  description: string
}

interface CalculationCardProps {
  item: Calculation
  onDelete: (id: string) => void
  onCopy: (width: number, height: number) => void
}

export function CalculationCard({ item, onDelete, onCopy }: CalculationCardProps) {
  return (
    <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 hover:border-[var(--border-strong)] transition-colors group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">{item.name}</h3>
          <p className="text-[12px] text-[var(--text-tertiary)]">{item.date}</p>
        </div>
        <button
          onClick={() => onDelete(item.id)}
          className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-[var(--bg-hover)] rounded-md text-[var(--color-error)] transition-all"
          aria-label="Delete calculation"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-2 mb-3">
        <div className="flex justify-between text-[12px]">
          <span className="text-[var(--text-secondary)]">Original</span>
          <span className="font-mono text-[var(--text-primary)]">{item.originalWidth}×{item.originalHeight}</span>
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="text-[var(--text-secondary)]">Target</span>
          <span className="font-mono text-[var(--accent)]">{item.targetRatio}</span>
        </div>
        <div className="flex justify-between text-[12px]">
          <span className="text-[var(--text-secondary)]">Result</span>
          <span className="font-mono font-medium text-[var(--text-primary)]">{item.calculatedWidth}×{item.calculatedHeight}</span>
        </div>
      </div>
      <p className="text-[12px] text-[var(--text-secondary)] mb-3 line-clamp-2">{item.description}</p>
      <button
        onClick={() => onCopy(item.calculatedWidth, item.calculatedHeight)}
        className="w-full h-8 border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] rounded-md text-[13px] font-medium flex items-center justify-center gap-2 transition-colors"
      >
        <Copy className="w-4 h-4" />
        Copy CSS
      </button>
    </div>
  )
}