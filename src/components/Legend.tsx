import { useState } from 'react'
import { DealSource } from '../types'

interface LegendProps {
  sources: DealSource[]
  onUpdateSource: (id: string, updates: Partial<DealSource>) => void
  onAddSource: (name: string, color: string) => void
  onRemoveSource: (id: string) => void
}

export function Legend({ sources, onUpdateSource, onAddSource, onRemoveSource }: LegendProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState('#6366F1')

  const handleAdd = () => {
    if (newName.trim()) {
      onAddSource(newName.trim(), newColor)
      setNewName('')
      setNewColor('#6366F1')
      setIsAdding(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-4" id="chart-legend">
      <h3 className="font-semibold text-brand-dark mb-3 font-suisse">Legend</h3>
      <div className="space-y-2">
        {sources.map((source) => (
          <div key={source.id} className="flex items-center gap-2">
            <input
              type="color"
              value={source.color}
              onChange={(e) => onUpdateSource(source.id, { color: e.target.value })}
              className="w-6 h-6 rounded cursor-pointer border-0"
            />
            <input
              type="text"
              value={source.name}
              onChange={(e) => onUpdateSource(source.id, { name: e.target.value })}
              className="flex-1 text-sm px-2 py-1 border rounded"
            />
            <button
              onClick={() => onRemoveSource(source.id)}
              className="text-gray-400 hover:text-red-500 text-lg leading-none"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {isAdding ? (
        <div className="mt-3 flex items-center gap-2">
          <input
            type="color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            className="w-6 h-6 rounded cursor-pointer border-0"
          />
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Source name"
            className="flex-1 text-sm px-2 py-1 border rounded"
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            autoFocus
          />
          <button
            onClick={handleAdd}
            className="text-green-500 hover:text-green-600 text-lg"
          >
            ✓
          </button>
          <button
            onClick={() => setIsAdding(false)}
            className="text-gray-400 hover:text-gray-600 text-lg"
          >
            ×
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="mt-3 text-sm text-brand-accent hover:text-brand-accent/80"
        >
          + Add source
        </button>
      )}
    </div>
  )
}
