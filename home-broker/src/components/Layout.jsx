import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  LineChart,
  Rocket,
  Wallet as WalletIcon,
  Search,
  Bell,
  Copy,
  Check,
  Activity,
} from 'lucide-react'
import { useState } from 'react'
import { useWallet } from './WalletContext'
import { brl } from '../lib/format'
import { marketIndex } from '../mock/events'
import TickerTape from './TickerTape'
import { ChangePill } from './ui'

const NAV = [
  { to: '/', label: 'Mercado', icon: LineChart, end: true },
  { to: '/ipo', label: 'IPOs', icon: Rocket },
  { to: '/wallet', label: 'Carteira', icon: WalletIcon },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0">
      <div className="grid place-items-center h-9 w-9 rounded-lg bg-panel-3 border border-up/30 shadow-glow">
        <Activity size={18} className="text-up" />
      </div>
      <div className="leading-tight">
        <div className="font-bold text-[15px] tracking-tight text-zinc-100">
          Festa<span className="text-up">Broker</span>
        </div>
        <div className="text-[10px] text-zinc-500 font-mono -mt-0.5">bolsa de festas</div>
      </div>
    </Link>
  )
}

function WalletButton() {
  const w = useWallet()
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(w.address).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1300)
  }
  if (!w.connected) {
    return (
      <button onClick={w.connect} className="btn px-4 py-2 bg-up text-black text-sm hover:bg-up/90">
        <WalletIcon size={15} /> Conectar wallet
      </button>
    )
  }
  return (
    <div className="flex items-center gap-3">
      <div className="hidden md:block text-right leading-tight">
        <div className="text-[10px] uppercase tracking-wide text-zinc-500">Saldo disponível</div>
        <div className="num font-semibold text-zinc-100 text-sm">{brl(w.balanceBRL)}</div>
      </div>
      <button
        onClick={copy}
        title="Copiar endereço"
        className="flex items-center gap-2 rounded-lg border border-line bg-panel-2 px-3 py-2 hover:border-chain/50 transition-colors"
      >
        <span className="h-2 w-2 rounded-full bg-up animate-pulseDot" />
        <span className="num text-xs text-zinc-300">{w.shortAddress}</span>
        {copied ? <Check size={13} className="text-up" /> : <Copy size={13} className="text-zinc-500" />}
      </button>
    </div>
  )
}

export default function Layout({ children }) {
  const loc = useLocation()
  return (
    <div className="min-h-screen flex flex-col">
      {/* Fita de cotações */}
      <TickerTape />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-line bg-panel/80 backdrop-blur-md">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-6 h-16 flex items-center gap-6">
          <Logo />

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-panel-3 text-zinc-100 border border-line'
                      : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
                  }`
                }
              >
                <n.icon size={16} />
                {n.label}
              </NavLink>
            ))}
          </nav>

          {/* índice IFST */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-panel-2">
            <span className="font-mono text-xs text-zinc-400">IFST</span>
            <span className="num text-sm font-semibold text-zinc-100">
              {marketIndex.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <ChangePill value={marketIndex.changePct} />
          </div>

          <div className="flex-1" />

          <button className="hidden sm:grid place-items-center h-9 w-9 rounded-lg border border-line bg-panel-2 text-zinc-400 hover:text-zinc-200">
            <Search size={16} />
          </button>
          <button className="hidden sm:grid place-items-center h-9 w-9 rounded-lg border border-line bg-panel-2 text-zinc-400 hover:text-zinc-200 relative">
            <Bell size={16} />
            <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-down" />
          </button>
          <WalletButton />
        </div>

        {/* Nav mobile */}
        <nav className="md:hidden flex items-center gap-1 px-4 pb-2">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-xs font-medium ${
                  isActive ? 'bg-panel-3 text-zinc-100 border border-line' : 'text-zinc-400'
                }`
              }
            >
              <n.icon size={15} />
              {n.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {/* Conteúdo */}
      <main key={loc.pathname} className="flex-1 mx-auto w-full max-w-[1500px] px-4 lg:px-6 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-line bg-panel/60">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-up animate-pulseDot" />
            <span className="font-mono">FestaChain · bloco #18.493.221 · gas 12 gwei</span>
          </div>
          <div className="text-center">
            Protótipo visual de demonstração — dados simulados, sem backend, sem blockchain real.
          </div>
          <div className="font-mono">v1.0.0 · testnet</div>
        </div>
      </footer>
    </div>
  )
}
