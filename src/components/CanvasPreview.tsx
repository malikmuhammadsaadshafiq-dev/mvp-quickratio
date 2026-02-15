'use client'

interface CanvasPreviewProps {
  originalWidth: number
  originalHeight: number
  calculatedWidth: number
  calculatedHeight: number
  targetRatio: string
}

export function CanvasPreview({
  originalWidth,
  originalHeight,
  calculatedWidth,
  calculatedHeight,
  targetRatio
}: CanvasPreviewProps) {
  const scaleX = (calculatedWidth / originalWidth) * 100
  const scaleY = (calculatedHeight / originalHeight) * 100
  
  return (
    <div className="relative w-full aspect-video bg-[var(--bg-hover)] rounded-lg border border-[var(--border-default)] overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="bg-[var(--accent)]/20 border-2 border-[var(--accent)] rounded-md flex items-center justify-center"
          style={{
            width: `${Math.min(scaleX, 100)}%`,
            height: `${Math.min(scaleY, 100)}%`
          }}
        >
          <span className="text-[11px] font-medium text-[var(--accent)] px-2">
            {targetRatio}
          </span>
        </div>
      </div>
      <div className="absolute bottom-2 right-2 text-[10px] text-[var(--text-tertiary)] font-mono">
        {calculatedWidth}×{calculatedHeight}
      </div>
    </div>
  )
}