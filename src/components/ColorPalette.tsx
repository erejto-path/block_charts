import { DealSource } from '../types'

interface ColorPaletteProps {
  sources: DealSource[]
  selectedCount: number
  onApplyColor: (color: string) => void
}

export function ColorPalette({ sources, selectedCount, onApplyColor }: ColorPaletteProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold text-brand-dark mb-3 font-suisse">
        Colors {selectedCount > 0 && <span className="text-brand-accent">({selectedCount} selected)</span>}
      </h3>
      <div className="flex flex-wrap gap-2">
        {sources.map((source) => (
          <button
            key={source.id}
            onClick={() => onApplyColor(source.color)}
            className="group flex items-center gap-2 px-3 py-2 rounded border border-gray-200 hover:border-gray-400 transition-colors"
            title={`Apply ${source.name}`}
          >
            <div
              className="w-5 h-5 rounded"
              style={{ backgroundColor: source.color }}
            />
            <span className="text-sm text-gray-600">{source.name}</span>
          </button>
        ))}
      </div>
      {selectedCount === 0 && (
        <p className="text-xs text-gray-400 mt-2">
          Click or drag to select squares, then click a color to apply
        </p>
      )}
    </div>
  )
}
