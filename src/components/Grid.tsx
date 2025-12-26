import { useState, useRef, useEffect } from 'react'
import { Square } from './Square'
import { SquareData } from '../types'

interface GridProps {
  rows: number
  cols: number
  squares: SquareData[]
  selectedSquares: Set<string>
  showLabels: boolean
  gap: number
  gridBg: string
  onSelect: (id: string, addToSelection: boolean) => void
  onSelectRange: (startId: string, endId: string) => void
  onLabelChange: (id: string, label: string) => void
}

export function Grid({
  rows,
  cols,
  squares,
  selectedSquares,
  showLabels,
  gap,
  gridBg,
  onSelect,
  onSelectRange,
  onLabelChange,
}: GridProps) {
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef<string | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false)
      dragStartRef.current = null
    }

    window.addEventListener('mouseup', handleMouseUp)
    return () => window.removeEventListener('mouseup', handleMouseUp)
  }, [])

  const handleDragStart = (id: string) => {
    setIsDragging(true)
    dragStartRef.current = id
    onSelect(id, false)
  }

  const handleDragEnter = (id: string) => {
    if (isDragging && dragStartRef.current) {
      onSelectRange(dragStartRef.current, id)
    }
  }

  return (
    <div
      ref={gridRef}
      className="inline-grid select-none"
      style={{
        gridTemplateColumns: `repeat(${cols}, 2.5rem)`,
        gridTemplateRows: `repeat(${rows}, 2.5rem)`,
        gap: `${gap}px`,
        padding: `${gap}px`,
        backgroundColor: gridBg,
      }}
    >
      {squares.map((square) => (
        <Square
          key={square.id}
          id={square.id}
          color={square.color}
          label={square.label}
          isSelected={selectedSquares.has(square.id)}
          showLabel={showLabels}
          onSelect={onSelect}
          onLabelChange={onLabelChange}
          onDragStart={handleDragStart}
          onDragEnter={handleDragEnter}
        />
      ))}
    </div>
  )
}
