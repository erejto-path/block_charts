import { useState } from 'react'
import { DealSource } from '../types'

interface ImportModalProps {
  isOpen: boolean
  onClose: () => void
  onImport: (data: { source: string; count: number }[]) => void
  sources: DealSource[]
}

export function ImportModal({ isOpen, onClose, onImport, sources }: ImportModalProps) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleImport = () => {
    setError('')
    const lines = text.trim().split('\n').filter(line => line.trim())
    const data: { source: string; count: number }[] = []

    for (const line of lines) {
      // Support formats: "source,count" or "source\tcount" or "source count"
      const parts = line.split(/[,\t]|\s{2,}/).map(p => p.trim())
      if (parts.length >= 2) {
        const source = parts[0]
        const count = parseInt(parts[1])
        if (!isNaN(count) && count > 0) {
          data.push({ source, count })
        }
      }
    }

    if (data.length === 0) {
      setError('No valid data found. Use format: source,count (one per line)')
      return
    }

    onImport(data)
    setText('')
    onClose()
  }

  const exampleText = sources.slice(0, 3).map((s, i) => `${s.name},${(i + 1) * 5}`).join('\n')

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">Import Deal Data</h2>

        <p className="text-sm text-gray-600 mb-3">
          Paste data in format: <code className="bg-gray-100 px-1">source,count</code> (one per line)
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={exampleText}
          className="w-full h-40 p-3 border rounded font-mono text-sm"
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => { setText(''); onClose() }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            className="px-4 py-2 bg-brand-dark text-brand-light rounded hover:bg-brand-dark/80"
          >
            Import
          </button>
        </div>
      </div>
    </div>
  )
}
