import { toPng, toSvg } from 'html-to-image'

export async function exportToPng(element: HTMLElement, filename = 'chart.png') {
  try {
    const dataUrl = await toPng(element, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
    })
    downloadDataUrl(dataUrl, filename)
  } catch (error) {
    console.error('Failed to export PNG:', error)
    throw error
  }
}

export async function exportToSvg(element: HTMLElement, filename = 'chart.svg') {
  try {
    const dataUrl = await toSvg(element, {
      backgroundColor: '#ffffff',
    })
    downloadDataUrl(dataUrl, filename)
  } catch (error) {
    console.error('Failed to export SVG:', error)
    throw error
  }
}

export async function copyToClipboard(element: HTMLElement) {
  try {
    const dataUrl = await toPng(element, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
    })

    const response = await fetch(dataUrl)
    const blob = await response.blob()

    await navigator.clipboard.write([
      new ClipboardItem({
        'image/png': blob,
      }),
    ])
  } catch (error) {
    console.error('Failed to copy to clipboard:', error)
    throw error
  }
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}
