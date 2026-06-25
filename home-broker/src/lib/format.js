// Helpers de formatação — todos puramente visuais.

export const brl = (v, opts = {}) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    ...opts,
  }).format(v ?? 0)

export const brlCompact = (v) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(v ?? 0)

export const num = (v) => new Intl.NumberFormat('pt-BR').format(v ?? 0)

export const numCompact = (v) =>
  new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 }).format(v ?? 0)

export const pct = (v) => `${v > 0 ? '+' : ''}${(v ?? 0).toFixed(2)}%`

export const signClass = (v) => (v > 0 ? 'text-up' : v < 0 ? 'text-down' : 'text-zinc-400')

export const dateBR = (iso) => {
  if (!iso) return '—'
  const [y, m, d] = iso.split('T')[0].split('-')
  return `${d}/${m}/${y}`
}
