import { ShieldCheck, TrendingUp, TrendingDown } from 'lucide-react'
import { pct, signClass } from '../lib/format'

// Badge "confirmado on-chain" — apenas visual.
export function OnChainBadge({ confirmations }) {
  return (
    <span className="chip border-chain/30 bg-chain/10 text-chain">
      <ShieldCheck size={13} />
      <span className="num">{confirmations ?? 0}</span> conf.
    </span>
  )
}

// Pílula de variação percentual com seta.
export function ChangePill({ value, size = 'sm' }) {
  const up = value >= 0
  const Icon = up ? TrendingUp : TrendingDown
  const pad = size === 'lg' ? 'px-2.5 py-1 text-sm' : 'px-2 py-0.5 text-xs'
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-mono font-semibold ${pad} ${
        up ? 'bg-up/10 text-up' : 'bg-down/10 text-down'
      }`}
    >
      <Icon size={size === 'lg' ? 15 : 12} />
      {pct(value)}
    </span>
  )
}

// Tag de gênero musical.
const GENRE_COLORS = {
  Eletrônica: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  'Rock / Indie': 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  Rock: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  Sertanejo: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  Funk: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300',
  'Black Music': 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  'Trap / Hip-Hop': 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  Pagode: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
}
export function GenreTag({ genre }) {
  return (
    <span className={`chip ${GENRE_COLORS[genre] || 'border-line bg-panel-3 text-zinc-300'}`}>
      {genre}
    </span>
  )
}

// Barra de progresso "% vendido".
export function ProgressBar({ value, className = '' }) {
  return (
    <div className={`h-1.5 w-full rounded-full bg-panel-3 overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-up/70 to-up"
        style={{ width: `${Math.min(100, Math.round(value * 100))}%` }}
      />
    </div>
  )
}

// Logo/avatar do ticker (monograma).
export function TickerLogo({ ticker, size = 38 }) {
  const letters = ticker.replace(/[0-9]/g, '').slice(0, 2)
  return (
    <div
      className="flex items-center justify-center rounded-lg border border-line bg-gradient-to-br from-panel-3 to-panel font-bold text-zinc-100 shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {letters}
    </div>
  )
}

export { signClass }
