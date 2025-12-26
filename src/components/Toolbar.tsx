import { useState } from 'react'

interface ToolbarProps {
  rows: number
  cols: number
  showLabels: boolean
  gap: number
  gridBg: string
  onSizeChange: (rows: number, cols: number) => void
  onGapChange: (gap: number) => void
  onGridBgChange: (bg: string) => void
  onToggleLabels: () => void
  onClear: () => void
  onImport: () => void
  onExportPNG: () => void
  onExportSVG: () => void
  onCopyToClipboard: () => void
}

const PRESETS = [
  { label: '5×5', rows: 5, cols: 5 },
  { label: '10×10', rows: 10, cols: 10 },
  { label: '10×5', rows: 5, cols: 10 },
  { label: '15×10', rows: 10, cols: 15 },
]

const BG_OPTIONS = [
  { label: 'Gray', value: '#D1D5DB' },
  { label: 'Dark', value: '#151515' },
  { label: 'None', value: 'transparent' },
]

export function Toolbar({
  rows,
  cols,
  showLabels,
  gap,
  gridBg,
  onSizeChange,
  onGapChange,
  onGridBgChange,
  onToggleLabels,
  onClear,
  onImport,
  onExportPNG,
  onExportSVG,
  onCopyToClipboard,
}: ToolbarProps) {
  const [customRows, setCustomRows] = useState(rows)
  const [customCols, setCustomCols] = useState(cols)

  const handleCustomSize = () => {
    if (customRows > 0 && customCols > 0) {
      onSizeChange(customRows, customCols)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Grid:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            onClick={() => onSizeChange(preset.rows, preset.cols)}
            className={`px-2 py-1 text-sm rounded ${
              rows === preset.rows && cols === preset.cols
                ? 'bg-brand-dark text-brand-light'
                : 'bg-brand-light hover:bg-brand-gray/20 text-brand-dark border border-brand-gray/30'
            }`}
          >
            {preset.label}
          </button>
        ))}
        <div className="flex items-center gap-1 ml-2">
          <input
            type="number"
            min="1"
            max="30"
            value={customCols}
            onChange={(e) => setCustomCols(parseInt(e.target.value) || 1)}
            className="w-12 px-1 py-1 text-sm border border-brand-gray/30 rounded text-center"
          />
          <span className="text-gray-400">×</span>
          <input
            type="number"
            min="1"
            max="30"
            value={customRows}
            onChange={(e) => setCustomRows(parseInt(e.target.value) || 1)}
            className="w-12 px-1 py-1 text-sm border border-brand-gray/30 rounded text-center"
          />
          <button
            onClick={handleCustomSize}
            className="px-2 py-1 text-sm bg-brand-gray/20 hover:bg-brand-gray/30 rounded"
          >
            Set
          </button>
        </div>
      </div>

      <div className="h-6 w-px bg-gray-200" />

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Gap:</span>
        <input
          type="range"
          min="0"
          max="8"
          value={gap}
          onChange={(e) => onGapChange(parseInt(e.target.value))}
          className="w-20"
        />
        <span className="text-sm text-gray-500 w-4">{gap}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Bg:</span>
        {BG_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onGridBgChange(opt.value)}
            className={`px-2 py-1 text-sm rounded ${
              gridBg === opt.value
                ? 'bg-brand-dark text-brand-light'
                : 'bg-brand-light hover:bg-brand-gray/20 text-brand-dark border border-brand-gray/30'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="h-6 w-px bg-gray-200" />

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={showLabels}
          onChange={onToggleLabels}
          className="rounded"
        />
        <span className="text-sm text-gray-600">Show labels</span>
      </label>

      <div className="h-6 w-px bg-gray-200" />

      <button
        onClick={onImport}
        className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded text-gray-700"
      >
        Import
      </button>

      <button
        onClick={onClear}
        className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded text-gray-700"
      >
        Clear
      </button>

      <div className="h-6 w-px bg-gray-200" />

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Export:</span>
        <button
          onClick={onExportPNG}
          className="px-3 py-1.5 text-sm bg-brand-dark hover:bg-brand-dark/80 rounded text-brand-light"
        >
          PNG
        </button>
        <button
          onClick={onExportSVG}
          className="px-3 py-1.5 text-sm bg-brand-dark hover:bg-brand-dark/80 rounded text-brand-light"
        >
          SVG
        </button>
        <button
          onClick={onCopyToClipboard}
          className="px-3 py-1.5 text-sm bg-brand-accent hover:bg-brand-accent/80 rounded text-brand-light"
        >
          Copy
        </button>
      </div>
    </div>
  )
}
