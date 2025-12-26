import { useState, useRef, useEffect } from 'react'

interface SquareProps {
  id: string
  color: string
  label: string
  isSelected: boolean
  showLabel: boolean
  onSelect: (id: string, addToSelection: boolean) => void
  onLabelChange: (id: string, label: string) => void
  onDragStart: (id: string) => void
  onDragEnter: (id: string) => void
}

export function Square({
  id,
  color,
  label,
  isSelected,
  showLabel,
  onSelect,
  onLabelChange,
  onDragStart,
  onDragEnter,
}: SquareProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(label)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleClick = (e: React.MouseEvent) => {
    onSelect(id, e.shiftKey)
  }

  const handleDoubleClick = () => {
    setEditValue(label)
    setIsEditing(true)
  }

  const handleBlur = () => {
    setIsEditing(false)
    if (editValue !== label) {
      onLabelChange(id, editValue)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur()
    } else if (e.key === 'Escape') {
      setEditValue(label)
      setIsEditing(false)
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      onDragStart(id)
    }
  }

  const handleMouseEnter = () => {
    onDragEnter(id)
  }

  return (
    <div
      className={`
        w-10 h-10 flex items-center justify-center cursor-pointer
        transition-all duration-100 text-xs font-medium
        ${isSelected ? 'ring-2 ring-brand-accent ring-offset-1' : ''}
      `}
      style={{ backgroundColor: color }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseDown={handleMouseDown}
      onMouseEnter={handleMouseEnter}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full h-full text-center bg-white/80 text-xs"
          maxLength={4}
        />
      ) : (
        showLabel && label && (
          <span className="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] font-pitch">
            {label}
          </span>
        )
      )}
    </div>
  )
}
