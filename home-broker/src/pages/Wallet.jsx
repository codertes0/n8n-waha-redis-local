import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Wallet as WalletIcon,
  Copy,
  Check,
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Banknote,
  QrCode,
} from 'lucide-react'
import { wallet, walletTotals } from '../mock/events'
import { brl, brlCompact, num, pct, signClass } from '../lib/format'
import { TickerLogo, ChangePill, OnChainBadge, GenreTag } from '../components/ui'
import { AreaChart, Area, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// QR fake desenhado deterministicamente (apenas decorativo).
function FakeQR() {
  const cells = []
  let seed = 7
  for (let i = 0; i < 169; i++) {
    seed = (seed * 16807) % 2147483647
    cells.push(seed % 100 < 48)
  }
  return (
    <div className="grid grid-cols-13 gap-px bg-panel p-2 rounded-lg border border-line w-fit"
         style={{ gridTemplateColumns: 'repeat(13, 1fr)' }}>
      {cells.map((on, i) => (
        <div
          key={i}
          className={`w-2 h-2 ${on ? 'bg-zinc-200' : 'bg-transparent'} rounded-[1px]`}
        />
      ))}
    </div>
  )
}

const PIE_COLORS = ['#00ff88', '#7c5cff', '#ffb84d', '#ff3b5c', '#38bdf8', '#f472b6']

export default function Wallet() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(wallet.address).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1300)
  }

  const allocation = wallet.holdings.map((h, i) => ({
    name: h.ticker,
    value: h.value,
    color: PIE_COLORS[i % PIE_COLORS.length],
  }))

  // série fake de evolução do patrimônio
  const equity = Array.from({ length: 40 }, (_, i) => ({
    i,
    v: walletTotals.patrimony * (0.86 + Math.sin(i / 5) * 0.04 + i * 0.0042),
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100 tracking-tight flex items-center gap-2">
            <WalletIcon size={24} className="text-up" /> Minha Carteira
          </h1>
          <p className="text-sm text-zinc-500 mt-1">Seus ingressos, saldo e histórico on-chain</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn px-4 py-2 bg-panel-2 border border-line text-zinc-300 text-sm hover:border-up/40">
            <Plus size={15} /> Depositar
          </button>
          <button className="btn px-4 py-2 bg-up text-black text-sm hover:bg-up/90">
            <Banknote size={15} /> Sacar
          </button>
        </div>
      </div>

      {/* topo: card wallet cripto + resumo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* card endereço/QR */}
        <div className="card p-5 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="chip border-up/30 bg-up/10 text-up">
              <span className="h-2 w-2 rounded-full bg-up animate-pulseDot" /> Conectada
            </span>
            <span className="text-xs text-zinc-500 font-mono">{wallet.network}</span>
          </div>
          <div className="flex items-center gap-4 mt-4">
            <FakeQR />
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wide text-zinc-500">Endereço</div>
              <div className="num text-sm text-zinc-200 break-all leading-snug mt-1">
                {wallet.address}
              </div>
              <div className="text-xs text-chain font-mono mt-1">{wallet.ens}</div>
              <button
                onClick={copy}
                className="btn mt-3 px-3 py-1.5 text-xs bg-panel-2 border border-line text-zinc-300 hover:border-chain/40"
              >
                {copied ? <Check size={13} className="text-up" /> : <Copy size={13} />}
                {copied ? 'Copiado' : 'Copiar endereço'}
              </button>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-line flex items-center justify-between">
            <span className="text-sm text-zinc-500">Saldo disponível</span>
            <span className="num text-lg font-semibold text-zinc-100">{brl(wallet.balanceBRL)}</span>
          </div>
        </div>

        {/* resumo de patrimônio + gráfico */}
        <div className="card p-5 lg:col-span-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Summary label="Patrimônio total" value={brl(walletTotals.patrimony)} />
            <Summary label="Investido" value={brl(walletTotals.invested)} />
            <Summary label="Valor de mercado" value={brl(walletTotals.value)} />
            <Summary
              label="Lucro / Prejuízo"
              value={brl(walletTotals.pnl)}
              accent={signClass(walletTotals.pnl)}
              pill={<ChangePill value={walletTotals.pnlPct} />}
            />
          </div>
          <div className="h-36 mt-2 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equity} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ff88" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="#00ff88" strokeWidth={2} fill="url(#eq)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* posições + alocação */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* tabela posições */}
        <div className="card overflow-hidden lg:col-span-2">
          <div className="px-4 py-3 border-b border-line">
            <h3 className="text-sm font-semibold text-zinc-200">Posições (ingressos)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[620px]">
              <thead>
                <tr className="text-[11px] uppercase tracking-wide text-zinc-500 border-b border-line">
                  <th className="text-left font-medium px-4 py-2.5">Ativo</th>
                  <th className="text-right font-medium px-4 py-2.5">Qtd</th>
                  <th className="text-right font-medium px-4 py-2.5">Preço médio</th>
                  <th className="text-right font-medium px-4 py-2.5">Atual</th>
                  <th className="text-right font-medium px-4 py-2.5">Valor</th>
                  <th className="text-right font-medium px-4 py-2.5">L/P</th>
                </tr>
              </thead>
              <tbody>
                {wallet.holdings.map((h) => {
                  const up = h.pnl >= 0
                  return (
                    <tr key={h.ticker} className="border-b border-line/50 hover:bg-panel-3/30">
                      <td className="px-4 py-3">
                        <Link to={`/ativo/${h.id}`} className="flex items-center gap-2.5">
                          <TickerLogo ticker={h.ticker} size={34} />
                          <div>
                            <div className="font-mono font-semibold text-zinc-100">{h.ticker}</div>
                            <div className="text-xs text-zinc-500 max-w-[140px] truncate">{h.name}</div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-right num text-zinc-300">{num(h.qty)}</td>
                      <td className="px-4 py-3 text-right num text-zinc-400">{brl(h.avgPrice)}</td>
                      <td className="px-4 py-3 text-right num text-zinc-100">{brl(h.current)}</td>
                      <td className="px-4 py-3 text-right num text-zinc-100 font-medium">{brl(h.value)}</td>
                      <td className="px-4 py-3 text-right">
                        <div className={`num font-semibold ${up ? 'text-up' : 'text-down'} flex items-center justify-end gap-1`}>
                          {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                          {pct(h.pnlPct)}
                        </div>
                        <div className={`num text-[11px] ${up ? 'text-up/70' : 'text-down/70'}`}>
                          {up ? '+' : ''}
                          {brl(h.pnl)}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* alocação pie */}
        <div className="card p-4">
          <h3 className="text-sm font-semibold text-zinc-200 mb-2">Alocação da carteira</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocation}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={2}
                  stroke="none"
                >
                  {allocation.map((a, i) => (
                    <Cell key={i} fill={a.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {allocation.map((a) => (
              <div key={a.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: a.color }} />
                  <span className="font-mono text-zinc-300">{a.name}</span>
                </span>
                <span className="num text-zinc-400">{brlCompact(a.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* histórico de transações */}
      <div className="card overflow-hidden">
        <div className="px-4 py-3 border-b border-line flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-200">Histórico de transações</h3>
          <span className="text-xs text-zinc-500 font-mono">{wallet.txHistory.length} registros on-chain</span>
        </div>
        <div className="divide-y divide-line/50">
          {wallet.txHistory.map((t, i) => {
            const isBuy = t.type === 'buy'
            const isSell = t.type === 'sell'
            const isDep = t.type === 'deposit'
            const label = isDep ? 'Depósito' : isBuy ? 'Compra' : 'Venda'
            const color = isDep ? 'text-chain' : isBuy ? 'text-up' : 'text-down'
            const bg = isDep ? 'bg-chain/10' : isBuy ? 'bg-up/10' : 'bg-down/10'
            return (
              <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-panel-3/30">
                <span className={`grid place-items-center h-8 w-8 rounded-lg ${bg} ${color}`}>
                  {isDep ? <Plus size={15} /> : isBuy ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-zinc-200 font-medium">{label}</span>
                    {t.ticker !== '—' && (
                      <span className="font-mono text-xs text-zinc-400">{t.ticker}</span>
                    )}
                    <OnChainBadge confirmations={t.conf} />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-600">
                    <span className="num truncate max-w-[200px]">{t.hash}</span>
                    <ExternalLink size={11} className="cursor-pointer hover:text-zinc-400 shrink-0" />
                  </div>
                </div>
                <div className="text-right">
                  <div className="num text-sm text-zinc-200">
                    {isDep ? brl(t.brl) : `${num(t.qty)} × ${brl(t.price)}`}
                  </div>
                  <div className="text-[11px] text-zinc-600">{t.time}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Summary({ label, value, accent, pill }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-zinc-500">{label}</div>
      <div className={`num text-lg font-semibold mt-0.5 ${accent || 'text-zinc-100'}`}>{value}</div>
      {pill && <div className="mt-1">{pill}</div>}
    </div>
  )
}
