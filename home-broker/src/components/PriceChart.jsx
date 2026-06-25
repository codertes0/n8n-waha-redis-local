import { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { CandlestickChart, LineChart as LineIcon } from 'lucide-react'

const PERIODS = ['1D', '1S', '1M', '3M', '1A', 'TUDO']

// Candlestick desenhado em SVG puro (Recharts não tem candle nativo).
function Candles({ candles, up }) {
  const w = 720
  const h = 300
  const padX = 8
  const padY = 16
  const highs = candles.map((c) => c.high)
  const lows = candles.map((c) => c.low)
  const max = Math.max(...highs)
  const min = Math.min(...lows)
  const range = max - min || 1
  const innerH = h - padY * 2
  const slot = (w - padX * 2) / candles.length
  const bodyW = Math.min(slot * 0.62, 12)
  const y = (v) => padY + innerH - ((v - min) / range) * innerH

  return (
    <div className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[300px]" preserveAspectRatio="none">
        {/* grid horizontal */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={padX}
            x2={w - padX}
            y1={padY + innerH * t}
            y2={padY + innerH * t}
            stroke="#1f2632"
            strokeWidth="1"
          />
        ))}
        {candles.map((c, i) => {
          const cx = padX + slot * i + slot / 2
          const bull = c.close >= c.open
          const color = bull ? '#00ff88' : '#ff3b5c'
          const yo = y(c.open)
          const yc = y(c.close)
          const top = Math.min(yo, yc)
          const bh = Math.max(2, Math.abs(yc - yo))
          return (
            <g key={i}>
              <line x1={cx} x2={cx} y1={y(c.high)} y2={y(c.low)} stroke={color} strokeWidth="1" />
              <rect
                x={cx - bodyW / 2}
                y={top}
                width={bodyW}
                height={bh}
                fill={color}
                opacity={bull ? 0.95 : 0.9}
                rx="1"
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs">
      <div className="num text-zinc-100 font-semibold">
        R$ {Number(payload[0].value).toFixed(2)}
      </div>
    </div>
  )
}

export default function PriceChart({ event }) {
  const [period, setPeriod] = useState('3M')
  const [mode, setMode] = useState('candle')
  const up = event.changePct >= 0
  const color = up ? '#00ff88' : '#ff3b5c'

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="flex items-baseline gap-3">
          <span className="num text-2xl font-bold text-zinc-100">
            R$ {event.price.toFixed(2)}
          </span>
          <span className={`num text-sm font-medium ${up ? 'text-up' : 'text-down'}`}>
            {up ? '+' : ''}
            {(event.price * (event.changePct / 100)).toFixed(2)} ({event.changePct.toFixed(2)}%)
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* toggle candle/linha */}
          <div className="flex rounded-lg border border-line bg-panel-2 p-0.5">
            <button
              onClick={() => setMode('candle')}
              className={`grid place-items-center h-7 w-8 rounded-md ${
                mode === 'candle' ? 'bg-panel-3 text-up' : 'text-zinc-500'
              }`}
              title="Candlestick"
            >
              <CandlestickChart size={15} />
            </button>
            <button
              onClick={() => setMode('line')}
              className={`grid place-items-center h-7 w-8 rounded-md ${
                mode === 'line' ? 'bg-panel-3 text-up' : 'text-zinc-500'
              }`}
              title="Linha"
            >
              <LineIcon size={15} />
            </button>
          </div>
          {/* períodos */}
          <div className="flex rounded-lg border border-line bg-panel-2 p-0.5">
            {PERIODS.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-2.5 h-7 rounded-md text-xs font-medium ${
                  period === p ? 'bg-panel-3 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'candle' ? (
        <Candles candles={event.candles} up={up} />
      ) : (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={event.line} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="pc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity="0.35" />
                  <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1f2632" vertical={false} />
              <XAxis dataKey="i" tick={false} axisLine={{ stroke: '#1f2632' }} />
              <YAxis
                tick={{ fill: '#52606d', fontSize: 11, fontFamily: 'monospace' }}
                axisLine={false}
                tickLine={false}
                width={48}
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={color}
                strokeWidth={2}
                fill="url(#pc)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
