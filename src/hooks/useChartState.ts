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
    gap: 2,
    gridBg: '#D1D5DB',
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

  const setGap = useCallback((gap: number) => {
    setState(prev => ({ ...prev, gap }))
  }, [])

  const setGridBg = useCallback((gridBg: string) => {
    setState(prev => ({ ...prev, gridBg }))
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

  const updateFromCounts = useCallback((counts: Record<string, number>, showCountOnLast = false) => {
    const newSquares = createEmptyGrid(state.rows, state.cols)
    const totalSquares = state.rows * state.cols

    // Helper to convert sequential index to snake pattern grid position
    // Fills from bottom-left, zigzagging: left→right on even rows (from bottom), right→left on odd rows
    const getSnakePosition = (idx: number): number => {
      const rowFromBottom = Math.floor(idx / state.cols)
      const colInRow = idx % state.cols
      const actualRow = state.rows - 1 - rowFromBottom

      // Even rows from bottom go left→right, odd rows go right→left
      const actualCol = rowFromBottom % 2 === 0 ? colInRow : state.cols - 1 - colInRow

      return actualRow * state.cols + actualCol
    }

    let filledCount = 0

    // Fill squares in order of sources, using snake pattern
    for (const source of state.sources) {
      const count = counts[source.id] || 0
      const startFilled = filledCount

      for (let i = 0; i < count && filledCount < totalSquares; i++) {
        const actualIdx = getSnakePosition(filledCount)
        newSquares[actualIdx].color = source.color
        filledCount++
      }

      // Add count label to last square of this source
      if (showCountOnLast && count > 0 && startFilled < totalSquares) {
        const lastFilledIdx = Math.min(startFilled + count - 1, totalSquares - 1)
        const actualIdx = getSnakePosition(lastFilledIdx)
        newSquares[actualIdx].label = String(count)
      }
    }

    setState(prev => ({ ...prev, squares: newSquares }))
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
    setGap,
    setGridBg,
    updateSource,
    addSource,
    removeSource,
    importData,
    updateFromCounts,
    clearGrid,
  }
}
