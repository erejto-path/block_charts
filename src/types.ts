export interface SquareData {
  id: string
  color: string
  label: string
}

export interface DealSource {
  id: string
  name: string
  color: string
}

export interface ChartState {
  rows: number
  cols: number
  squares: SquareData[]
  sources: DealSource[]
  showLabels: boolean
  gap: number
  gridBg: string
}

// Brand colors
export const BRAND = {
  dark: '#151515',
  light: '#F9F9F9',
  gray: '#A09F9E',
  accent: '#EB5231',
  blue: '#B9CCDE',
}

export const DEFAULT_SOURCES: DealSource[] = [
  { id: '1', name: 'Inbound', color: '#EB5231' },     // accent red
  { id: '2', name: 'Outbound', color: '#B9CCDE' },    // blue
  { id: '3', name: 'Referral', color: '#151515' },    // dark
  { id: '4', name: 'Partner', color: '#A09F9E' },     // gray
]

export const DEFAULT_EMPTY_COLOR = '#F9F9F9'
