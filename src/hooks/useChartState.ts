import { useState, useCallback } from 'react'
import { SquareData, DealSource, ChartState, DEFAULT_SOURCES, DEFAULT_EMPTY_COLOR } from '../types'

function createEmptyGrid(rows: number, cols: number): SquareData[] {
  const squares: SquareData[] = []
  for (let i = 0; i < rows * cols; i++) {
    squares.push({
      id: `square-${i}`,
      color: DEFAULT_EMPTY_COLOR,
      label: '',
    })
  }
  return squares
}

export function useChartState(initialRows = 10, initialCols = 10) {
  const [state, setState] = useState<ChartState>({
    rows: initialRows,
    cols: initialCols,
    squares: createEmptyGrid(initialRows, initialCols),
    sources: DEFAULT_SOURCES,
    showLabels: true,
  })

  const [selectedSquares, setSelectedSquares] = useState<Set<string>>(new Set())

  const setGridSize = useCallback((rows: number, cols: number) => {
    setState(prev => ({
      ...prev,
      rows,
      cols,
      squares: createEmptyGrid(rows, cols),
    }))
    setSelectedSquares(new Set())
  }, [])

  const toggleSquareSelection = useCallback((id: string, addToSelection: boolean) => {
    setSelectedSquares(prev => {
      const next = new Set(addToSelection ? prev : [])
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const selectRange = useCallback((startId: string, endId: string) => {
    const startIdx = parseInt(startId.split('-')[1])
    const endIdx = parseInt(endId.split('-')[1])
    const minIdx = Math.min(startIdx, endIdx)
    const maxIdx = Math.max(startIdx, endIdx)

    const startRow = Math.floor(minIdx / state.cols)
    const startCol = minIdx % state.cols
    const endRow = Math.floor(maxIdx / state.cols)
    const endCol = maxIdx % state.cols

    const minRow = Math.min(startRow, endRow)
    const maxRow = Math.max(startRow, endRow)
    const minCol = Math.min(startCol, endCol)
    const maxCol = Math.max(startCol, endCol)

    const selected = new Set<string>()
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        selected.add(`square-${r * state.cols + c}`)
      }
    }
    setSelectedSquares(selected)
  }, [state.cols])

  const clearSelection = useCallback(() => {
    setSelectedSquares(new Set())
  }, [])

  const applyColorToSelected = useCallback((color: string) => {
    if (selectedSquares.size === 0) return
    setState(prev => ({
      ...prev,
      squares: prev.squares.map(sq =>
        selectedSquares.has(sq.id) ? { ...sq, color } : sq
      ),
    }))
  }, [selectedSquares])

  const setSquareLabel = useCallback((id: string, label: string) => {
    setState(prev => ({
      ...prev,
      squares: prev.squares.map(sq =>
        sq.id === id ? { ...sq, label } : sq
      ),
    }))
  }, [])

  const toggleShowLabels = useCallback(() => {
    setState(prev => ({ ...prev, showLabels: !prev.showLabels }))
  }, [])

  const updateSource = useCallback((id: string, updates: Partial<DealSource>) => {
    setState(prev => ({
      ...prev,
      sources: prev.sources.map(s =>
        s.id === id ? { ...s, ...updates } : s
      ),
    }))
  }, [])

  const addSource = useCallback((name: string, color: string) => {
    setState(prev => ({
      ...prev,
      sources: [...prev.sources, { id: `source-${Date.now()}`, name, color }],
    }))
  }, [])

  const removeSource = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      sources: prev.sources.filter(s => s.id !== id),
    }))
  }, [])

  const importData = useCallback((data: { source: string; count: number }[]) => {
    const colorMap = new Map<string, string>()
    state.sources.forEach(s => colorMap.set(s.name.toLowerCase(), s.color))

    const newSquares = createEmptyGrid(state.rows, state.cols)
    let idx = 0

    for (const { source, count } of data) {
      const color = colorMap.get(source.toLowerCase()) || DEFAULT_EMPTY_COLOR
      for (let i = 0; i < count && idx < newSquares.length; i++) {
        newSquares[idx].color = color
        idx++
      }
    }

    setState(prev => ({ ...prev, squares: newSquares }))
    setSelectedSquares(new Set())
  }, [state.rows, state.cols, state.sources])

  const clearGrid = useCallback(() => {
    setState(prev => ({
      ...prev,
      squares: createEmptyGrid(prev.rows, prev.cols),
    }))
    setSelectedSquares(new Set())
  }, [])

  return {
    state,
    selectedSquares,
    setGridSize,
    toggleSquareSelection,
    selectRange,
    clearSelection,
    applyColorToSelected,
    setSquareLabel,
    toggleShowLabels,
    updateSource,
    addSource,
    removeSource,
    importData,
    clearGrid,
  }
}
