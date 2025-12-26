interface ToolbarProps {
  rows: number
  cols: number
  showLabels: boolean
  onSizeChange: (rows: number, cols: number) => void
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

export function Toolbar({
  rows,
  cols,
  showLabels,
  onSizeChange,
  onToggleLabels,
  onClear,
  onImport,
  onExportPNG,
  onExportSVG,
  onCopyToClipboard,
}: ToolbarProps) {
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
