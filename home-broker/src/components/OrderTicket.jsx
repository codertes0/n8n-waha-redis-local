import { useState } from 'react'
import { Wallet, Zap, Check, Minus, Plus } from 'lucide-react'
import { brl } from '../lib/format'

// Boleta de compra/venda — apenas visual. Submete um "toast" fake.
export default function OrderTicket({ event }) {
  const [side, setSide] = useState('buy')
  const [qty, setQty] = useState(1)
  const [price, setPrice] = useState(event.price.toFixed(2))
  const [orderType, setOrderType] = useState('limit')
  const [sent, setSent] = useState(false)

  const total = (parseFloat(price || 0) * qty || 0).toFixed(2)
  const isBuy = side === 'buy'

  const submit = () => {
    setSent(true)
    setTimeout(() => setSent(false), 2200)
  }

  const step = (d) => setQty((q) => Math.max(1, q + d))

  return (
    <div className="card overflow-hidden">
      {/* tabs compra/venda */}
      <div className="grid grid-cols-2">
        <button
          onClick={() => setSide('buy')}
          className={`py-3 text-sm font-semibold transition-colors ${
            isBuy ? 'bg-up/10 text-up border-b-2 border-up' : 'text-zinc-500 border-b border-line'
          }`}
        >
          Comprar
        </button>
        <button
          onClick={() => setSide('sell')}
          className={`py-3 text-sm font-semibold transition-colors ${
            !isBuy ? 'bg-down/10 text-down border-b-2 border-down' : 'text-zinc-500 border-b border-line'
          }`}
        >
          Vender
        </button>
      </div>

      <div className="p-4 space-y-3">
        {/* tipo de ordem */}
        <div className="flex rounded-lg border border-line bg-panel-2 p-0.5 text-xs">
          {['limit', 'market'].map((t) => (
            <button
              key={t}
              onClick={() => setOrderType(t)}
              className={`flex-1 py-1.5 rounded-md font-medium capitalize ${
                orderType === t ? 'bg-panel-3 text-zinc-100' : 'text-zinc-500'
              }`}
            >
              {t === 'limit' ? 'Limitada' : 'Mercado'}
            </button>
          ))}
        </div>

        {/* quantidade */}
        <label className="block">
          <span className="text-[11px] uppercase tracking-wide text-zinc-500">Quantidade (ingressos)</span>
          <div className="mt-1 flex items-center rounded-lg border border-line bg-panel-2">
            <button onClick={() => step(-1)} className="px-3 py-2.5 text-zinc-400 hover:text-zinc-200">
              <Minus size={14} />
            </button>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="flex-1 bg-transparent text-center num text-zinc-100 outline-none"
            />
            <button onClick={() => step(1)} className="px-3 py-2.5 text-zinc-400 hover:text-zinc-200">
              <Plus size={14} />
            </button>
          </div>
        </label>

        {/* preço */}
        <label className="block">
          <span className="text-[11px] uppercase tracking-wide text-zinc-500">
            Preço {orderType === 'market' && <span className="text-zinc-600">(a mercado)</span>}
          </span>
          <div className="mt-1 flex items-center rounded-lg border border-line bg-panel-2 px-3">
            <span className="text-zinc-500 text-sm">R$</span>
            <input
              type="text"
              value={orderType === 'market' ? 'Mercado' : price}
              disabled={orderType === 'market'}
              onChange={(e) => setPrice(e.target.value)}
              className="flex-1 bg-transparent text-right num text-zinc-100 outline-none py-2.5 disabled:text-zinc-500"
            />
          </div>
        </label>

        {/* atalhos % */}
        <div className="grid grid-cols-4 gap-1.5">
          {[1, 5, 10, 25].map((q) => (
            <button
              key={q}
              onClick={() => setQty(q)}
              className="py-1.5 rounded-md border border-line bg-panel-2 text-xs text-zinc-400 hover:text-zinc-200 num"
            >
              {q}
            </button>
          ))}
        </div>

        {/* resumo */}
        <div className="rounded-lg bg-panel-2 border border-line p-3 space-y-1.5 text-sm">
          <Row label="Subtotal" value={brl(total)} />
          <Row label="Taxa de rede (gas)" value="≈ R$ 0,42" muted />
          <div className="h-px bg-line my-1" />
          <Row label="Total estimado" value={brl(+total + 0.42)} bold />
        </div>

        {/* botão */}
        <button
          onClick={submit}
          disabled={sent}
          className={`btn w-full py-3 text-sm ${
            sent
              ? 'bg-chain/20 text-chain border border-chain/40'
              : isBuy
              ? 'bg-up text-black hover:bg-up/90'
              : 'bg-down text-white hover:bg-down/90'
          }`}
        >
          {sent ? (
            <>
              <Check size={16} /> Ordem assinada · transmitindo on-chain…
            </>
          ) : (
            <>
              <Zap size={16} />
              {isBuy ? 'Comprar' : 'Vender'} {event.ticker}
            </>
          )}
        </button>

        <p className="flex items-center gap-1.5 text-[11px] text-zinc-600 justify-center">
          <Wallet size={12} /> Liquidação automática via smart contract (simulado)
        </p>
      </div>
    </div>
  )
}

function Row({ label, value, bold, muted }) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? 'text-zinc-600' : 'text-zinc-400'}>{label}</span>
      <span className={`num ${bold ? 'text-zinc-100 font-semibold' : 'text-zinc-300'}`}>{value}</span>
    </div>
  )
}
