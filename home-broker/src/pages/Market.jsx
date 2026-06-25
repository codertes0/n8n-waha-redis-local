import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Flame, Rocket, Layers, ArrowUpDown, TrendingUp, Search } from 'lucide-react'
import { events, marketIndex, walletTotals } from '../mock/events'
import { brl, brlCompact, pct, signClass } from '../lib/format'
import Sparkline from '../components/Sparkline'
import { ChangePill, GenreTag, TickerLogo, ProgressBar } from '../components/ui'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'

const FILTERS = [
  { key: 'all', label: 'Todos', icon: Layers },
  { key: 'up', label: 'Em alta', icon: Flame },
  { key: 'ipo', label: 'IPOs recentes', icon: Rocket },
  { key: 'follow', label: 'Follow-ons abertos', icon: Layers },
]

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="card p-4">
      <div className="text-[11px] uppercase tracking-wide text-zinc-500">{label}</div>
      <div className={`num text-xl font-semibold mt-1 ${accent || 'text-zinc-100'}`}>{value}</div>
      {sub && <div className="text-xs mt-0.5">{sub}</div>}
    </div>
  )
}

export default function Market() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('vol')

  const rows = useMemo(() => {
    let list = events.filter((e) => {
      if (filter === 'up') return e.changePct > 0
      if (filter === 'ipo') return e.type === 'ipo'
      if (filter === 'follow') return e.type === 'follow-on'
      return true
    })
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (e) => e.ticker.toLowerCase().includes(q) || e.name.toLowerCase().includes(q)
      )
    }
    const dir = (a, b) => {
      if (sort === 'vol') return b.vol - a.vol
      if (sort === 'change') return b.changePct - a.changePct
      if (sort === 'price') return b.price - a.price
      if (sort === 'cap') return b.marketCap - a.marketCap
      return 0
    }
    return [...list].sort(dir)
  }, [filter, query, sort])

  const topGainer = [...events].sort((a, b) => b.changePct - a.changePct)[0]

  return (
    <div className="space-y-6">
      {/* Cabeçalho de resumo */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100 tracking-tight">Mercado de Festas</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Negocie ingressos como ativos · pregão aberto ·{' '}
            <span className="text-up">{events.length} ativos listados</span>
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:w-[640px]">
          <StatCard
            label="Índice IFST"
            value={marketIndex.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            sub={<ChangePill value={marketIndex.changePct} />}
          />
          <StatCard
            label="Patrimônio"
            value={brlCompact(walletTotals.patrimony)}
            sub={<ChangePill value={walletTotals.pnlPct} />}
          />
          <StatCard
            label="Volume 24h"
            value={brlCompact(events.reduce((a, e) => a + e.vol, 0))}
            sub={<span className="text-zinc-500 text-xs">{events.length} ativos</span>}
          />
          <StatCard
            label="Maior alta"
            value={topGainer.ticker}
            accent="text-up"
            sub={<ChangePill value={topGainer.changePct} />}
          />
        </div>
      </div>

      {/* Destaque maior alta */}
      <Link
        to={`/ativo/${topGainer.id}`}
        className="card p-4 flex items-center gap-4 hover:border-up/40 transition-colors group overflow-hidden relative"
      >
        <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={topGainer.line}>
              <defs>
                <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00ff88" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="price" stroke="#00ff88" strokeWidth={2} fill="url(#hl)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="relative flex items-center gap-4 w-full">
          <span className="chip border-up/30 bg-up/10 text-up">
            <Flame size={13} /> Destaque do pregão
          </span>
          <TickerLogo ticker={topGainer.ticker} size={42} />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-zinc-100">{topGainer.ticker}</span>
              <GenreTag genre={topGainer.genre} />
            </div>
            <div className="text-sm text-zinc-400">{topGainer.name}</div>
          </div>
          <div className="flex-1" />
          <div className="text-right">
            <div className="num text-xl font-semibold text-zinc-100">{brl(topGainer.price)}</div>
            <ChangePill value={topGainer.changePct} size="lg" />
          </div>
        </div>
      </Link>

      {/* Filtros + busca */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`btn px-3.5 py-2 text-sm border ${
                filter === f.key
                  ? 'bg-panel-3 text-zinc-100 border-up/40'
                  : 'bg-panel-2 text-zinc-400 border-line hover:text-zinc-200'
              }`}
            >
              <f.icon size={15} /> {f.label}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ticker ou festa…"
            className="bg-panel-2 border border-line rounded-lg pl-9 pr-3 py-2 text-sm w-full md:w-64 outline-none focus:border-up/40 placeholder:text-zinc-600"
          />
        </div>
      </div>

      {/* Tabela de mercado */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[860px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-wide text-zinc-500 border-b border-line">
                <th className="text-left font-medium px-4 py-3">Ativo</th>
                <th className="text-left font-medium px-4 py-3">Gênero</th>
                <SortableTh label="Preço" k="price" sort={sort} setSort={setSort} />
                <SortableTh label="Var. dia" k="change" sort={sort} setSort={setSort} />
                <th className="text-right font-medium px-4 py-3">7d</th>
                <SortableTh label="Volume" k="vol" sort={sort} setSort={setSort} />
                <SortableTh label="Mkt Cap" k="cap" sort={sort} setSort={setSort} />
                <th className="text-left font-medium px-4 py-3">Próx. lote</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => {
                const up = e.changePct >= 0
                const isIpo = e.type === 'ipo'
                return (
                  <tr
                    key={e.id}
                    className="border-b border-line/50 hover:bg-panel-3/40 transition-colors group"
                  >
                    <td className="px-4 py-3">
                      <Link to={`/ativo/${e.id}`} className="flex items-center gap-3">
                        <TickerLogo ticker={e.ticker} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-semibold text-zinc-100">{e.ticker}</span>
                            {isIpo && (
                              <span className="chip border-chain/30 bg-chain/10 text-chain py-0.5">
                                <Rocket size={11} /> IPO
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-zinc-500 max-w-[180px] truncate">{e.name}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <GenreTag genre={e.genre} />
                    </td>
                    <td className="px-4 py-3 text-right num font-semibold text-zinc-100">
                      {brl(e.price)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {isIpo ? (
                        <span className="text-xs text-chain font-mono">estreia</span>
                      ) : (
                        <span className={`num font-medium ${signClass(e.changePct)}`}>
                          {pct(e.changePct)}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <Sparkline data={e.spark} up={up} />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right num text-zinc-300">
                      {e.vol ? brlCompact(e.vol) : <span className="text-zinc-600">—</span>}
                    </td>
                    <td className="px-4 py-3 text-right num text-zinc-300">
                      {brlCompact(e.marketCap)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-zinc-400">{e.nextLote}</span>
                    </td>
                  </tr>
                )
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-zinc-500">
                    Nenhum ativo encontrado para “{query}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-zinc-600 flex items-center gap-2">
        <TrendingUp size={13} /> Cotações simuladas para demonstração. Clique em um ativo para ver o book de ofertas e a boleta.
      </p>
    </div>
  )
}

function SortableTh({ label, k, sort, setSort }) {
  return (
    <th className="text-right font-medium px-4 py-3">
      <button
        onClick={() => setSort(k)}
        className={`inline-flex items-center gap-1 hover:text-zinc-200 ${
          sort === k ? 'text-up' : ''
        }`}
      >
        {label}
        <ArrowUpDown size={11} />
      </button>
    </th>
  )
}
