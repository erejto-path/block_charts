import { useState, useRef } from 'react'
import { Grid } from './components/Grid'
import { ColorPalette } from './components/ColorPalette'
import { Legend } from './components/Legend'
import { Toolbar } from './components/Toolbar'
import { ImportModal } from './components/ImportModal'
import { DealInput } from './components/DealInput'
import { useChartState } from './hooks/useChartState'
import { exportToPng, exportToSvg, copyToClipboard } from './utils/export'

function App() {
  const {
    state,
    selectedSquares,
    setGridSize,
    toggleSquareSelection,
    selectRange,
    clearSelection,
    applyColorToSelected,
    setSquareLabel,
    toggleShowLabels,
    setGap,
    setGridBg,
    updateSource,
    addSource,
    removeSource,
    importData,
    updateFromCounts,
    clearGrid,
  } = useChartState()

  const getExportFilename = (ext: string) => {
    const now = new Date()
    const yy = String(now.getFullYear()).slice(-2)
    const mm = String(now.getMonth() + 1).padStart(2, '0')
    const dd = String(now.getDate()).padStart(2, '0')
    const hh = String(now.getHours()).padStart(2, '0')
    const min = String(now.getMinutes()).padStart(2, '0')
    return `${yy}-${mm}-${dd} - ${hh}.${min} - Deal Chart.${ext}`
  }

  const [showImportModal, setShowImportModal] = useState(false)
  const [exportStatus, setExportStatus] = useState<string | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)

  const handleExportPNG = async () => {
    if (!chartRef.current) return
    try {
      setExportStatus('Exporting PNG...')
      await exportToPng(chartRef.current, getExportFilename('png'))
      setExportStatus('PNG exported!')
    } catch {
      setExportStatus('Export failed')
    }
    setTimeout(() => setExportStatus(null), 2000)
  }

  const handleExportSVG = async () => {
    if (!chartRef.current) return
    try {
      setExportStatus('Exporting SVG...')
      await exportToSvg(chartRef.current, getExportFilename('svg'))
      setExportStatus('SVG exported!')
    } catch {
      setExportStatus('Export failed')
    }
    setTimeout(() => setExportStatus(null), 2000)
  }

  const handleCopyToClipboard = async () => {
    if (!chartRef.current) return
    try {
      setExportStatus('Copying...')
      await copyToClipboard(chartRef.current)
      setExportStatus('Copied to clipboard!')
    } catch {
      setExportStatus('Copy failed')
    }
    setTimeout(() => setExportStatus(null), 2000)
  }

  const handleClickOutside = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement
    if (!target.closest('.grid-container') && !target.closest('.color-palette')) {
      clearSelection()
    }
  }

  return (
    <div className="min-h-screen bg-brand-light p-6" onClick={handleClickOutside}>
      <div className="max-w-6xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-brand-dark font-suisse">Square Chart</h1>

        <Toolbar
          rows={state.rows}
          cols={state.cols}
          showLabels={state.showLabels}
          gap={state.gap}
          gridBg={state.gridBg}
          onSizeChange={setGridSize}
          onGapChange={setGap}
          onGridBgChange={setGridBg}
          onToggleLabels={toggleShowLabels}
          onClear={clearGrid}
          onImport={() => setShowImportModal(true)}
          onExportPNG={handleExportPNG}
          onExportSVG={handleExportSVG}
          onCopyToClipboard={handleCopyToClipboard}
        />

        {exportStatus && (
          <div className="bg-brand-blue/30 text-brand-dark px-4 py-2 rounded">
            {exportStatus}
          </div>
        )}

        <div className="flex gap-6 items-start">
          <div className="space-y-4">
            <DealInput
              sources={state.sources}
              rows={state.rows}
              cols={state.cols}
              onUpdate={updateFromCounts}
            />

            <Legend
              sources={state.sources}
              onUpdateSource={updateSource}
              onAddSource={addSource}
              onRemoveSource={removeSource}
            />

            <div className="color-palette">
              <ColorPalette
                sources={state.sources}
                selectedCount={selectedSquares.size}
                onApplyColor={applyColorToSelected}
              />
            </div>
          </div>

          <div
            ref={chartRef}
            className="bg-white p-4 rounded-lg shadow grid-container"
          >
            <Grid
              rows={state.rows}
              cols={state.cols}
              squares={state.squares}
              selectedSquares={selectedSquares}
              showLabels={state.showLabels}
              gap={state.gap}
              gridBg={state.gridBg}
              onSelect={toggleSquareSelection}
              onSelectRange={selectRange}
              onLabelChange={setSquareLabel}
            />
          </div>
        </div>
      </div>

      <ImportModal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImport={importData}
        sources={state.sources}
      />
    </div>
  )
}

export default App
