import { num } from '../lib/format'

// Book de ofertas (order book) — compra (bids) x venda (asks).
export default function OrderBook({ book, lastPrice, changePct }) {
  const maxCum = Math.max(
    book.bids[book.bids.length - 1]?.cum || 1,
    book.asks[book.asks.length - 1]?.cum || 1
  )
  const up = changePct >= 0
  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 border-b border-line flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-200">Book de ofertas</h3>
        <span className="text-[11px] text-zinc-500 font-mono">qtd · preço</span>
      </div>

      <div className="grid grid-cols-2 text-[11px] uppercase tracking-wide text-zinc-500 px-3 pt-2">
        <div className="text-up">Compra</div>
        <div className="text-down text-right">Venda</div>
      </div>

      <div className="grid grid-cols-2 gap-px p-3 pt-1">
        {/* Bids */}
        <div className="space-y-px">
          {book.bids.map((b, i) => (
            <div key={i} className="relative flex items-center justify-between px-2 py-1 text-xs">
              <div
                className="absolute inset-y-0 right-0 bg-up/10 rounded-sm"
                style={{ width: `${(b.cum / maxCum) * 100}%` }}
              />
              <span className="num relative text-zinc-400">{num(b.qty)}</span>
              <span className="num relative font-medium text-up">{b.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
        {/* Asks */}
        <div className="space-y-px">
          {book.asks.map((a, i) => (
            <div key={i} className="relative flex items-center justify-between px-2 py-1 text-xs">
              <div
                className="absolute inset-y-0 left-0 bg-down/10 rounded-sm"
                style={{ width: `${(a.cum / maxCum) * 100}%` }}
              />
              <span className="num relative font-medium text-down">{a.price.toFixed(2)}</span>
              <span className="num relative text-zinc-400">{num(a.qty)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Spread / último */}
      <div className="border-t border-line px-4 py-2.5 flex items-center justify-between">
        <span className="text-[11px] text-zinc-500">Último</span>
        <span className={`num font-semibold ${up ? 'text-up' : 'text-down'}`}>
          R$ {lastPrice.toFixed(2)}
        </span>
      </div>
    </div>
  )
}
