import { useState, useEffect } from 'react'
import { DealSource } from '../types'

interface DealInputProps {
  sources: DealSource[]
  rows: number
  cols: number
  onUpdate: (counts: Record<string, number>, showCountOnLast: boolean) => void
}

export function DealInput({ sources, rows, cols, onUpdate }: DealInputProps) {
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {}
    sources.forEach(s => { initial[s.id] = 0 })
    return initial
  })
  const [showCountOnLast, setShowCountOnLast] = useState(true)

  useEffect(() => {
    // Update counts when sources change
    const newCounts: Record<string, number> = {}
    sources.forEach(s => {
      newCounts[s.id] = counts[s.id] || 0
    })
    setCounts(newCounts)
  }, [sources.length])

  // Re-apply counts when grid size changes
  useEffect(() => {
    const hasValues = Object.values(counts).some(c => c > 0)
    if (hasValues) {
      onUpdate(counts, showCountOnLast)
    }
  }, [rows, cols])

  const handleChange = (sourceId: string, value: string) => {
    const num = parseInt(value) || 0
    const newCounts = { ...counts, [sourceId]: Math.max(0, num) }
    setCounts(newCounts)
    onUpdate(newCounts, showCountOnLast)
  }

  const handleToggleCount = () => {
    const newValue = !showCountOnLast
    setShowCountOnLast(newValue)
    onUpdate(counts, newValue)
  }

  const total = Object.values(counts).reduce((sum, n) => sum + n, 0)

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold text-brand-dark mb-3 font-suisse">
        Deal Counts <span className="text-brand-gray font-normal">({total} total)</span>
      </h3>
      <div className="space-y-2">
        {sources.map((source) => (
          <div key={source.id} className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded flex-shrink-0"
              style={{ backgroundColor: source.color }}
            />
            <span className="text-sm text-brand-dark flex-1 truncate">{source.name}</span>
            <input
              type="number"
              min="0"
              value={counts[source.id] || 0}
              onChange={(e) => handleChange(source.id, e.target.value)}
              className="w-16 px-2 py-1 text-sm border border-brand-gray/30 rounded text-right font-pitch"
            />
          </div>
        ))}
      </div>

      <label className="flex items-center gap-2 mt-3 pt-3 border-t border-brand-gray/20 cursor-pointer">
        <input
          type="checkbox"
          checked={showCountOnLast}
          onChange={handleToggleCount}
          className="rounded"
        />
        <span className="text-sm text-brand-dark">Show count on last square</span>
      </label>
    </div>
  )
}
