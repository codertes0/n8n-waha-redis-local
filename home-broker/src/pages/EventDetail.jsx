import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Ticket,
  Layers,
  Boxes,
  ExternalLink,
  Copy,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import { getEvent } from '../mock/events'
import { brl, brlCompact, num, dateBR } from '../lib/format'
import PriceChart from '../components/PriceChart'
import OrderBook from '../components/OrderBook'
import OrderTicket from '../components/OrderTicket'
import { ChangePill, GenreTag, TickerLogo, ProgressBar, OnChainBadge } from '../components/ui'

function InfoRow({ icon: Icon, label, value, accent }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-line/50 last:border-0">
      <span className="flex items-center gap-2 text-sm text-zinc-500">
        <Icon size={14} /> {label}
      </span>
      <span className={`num text-sm font-medium ${accent || 'text-zinc-200'}`}>{value}</span>
    </div>
  )
}

export default function EventDetail() {
  const { id } = useParams()
  const event = getEvent(id)
  const [tab, setTab] = useState('lotes')

  if (!event) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-400">Ativo não encontrado.</p>
        <Link to="/" className="text-up text-sm">
          Voltar ao mercado
        </Link>
      </div>
    )
  }

  const up = event.changePct >= 0

  return (
    <div className="space-y-5">
      {/* breadcrumb + header */}
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300">
        <ArrowLeft size={15} /> Mercado
      </Link>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <TickerLogo ticker={event.ticker} size={52} />
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold text-zinc-100 font-mono">{event.ticker}</h1>
              <GenreTag genre={event.genre} />
              {event.type === 'follow-on' && (
                <span className="chip border-line bg-panel-2 text-zinc-400">
                  <Layers size={12} /> {event.nextLote}
                </span>
              )}
            </div>
            <p className="text-zinc-400 text-sm mt-0.5">{event.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="num text-3xl font-bold text-zinc-100">{brl(event.price)}</div>
            <div className="mt-1 flex justify-end">
              <ChangePill value={event.changePct} size="lg" />
            </div>
          </div>
        </div>
      </div>

      {/* contrato */}
      <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
        <span className="chip border-chain/30 bg-chain/10 text-chain py-0.5">contrato</span>
        <span className="truncate max-w-[260px]">{event.contract}</span>
        <Copy size={12} className="cursor-pointer hover:text-zinc-300" />
        <ExternalLink size={12} className="cursor-pointer hover:text-zinc-300" />
      </div>

      {/* grid principal */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* coluna esquerda: gráfico + tabs */}
        <div className="xl:col-span-8 space-y-5">
          <PriceChart event={event} />

          {/* descrição do ativo */}
          <div className="card p-4">
            <p className="text-sm text-zinc-400 leading-relaxed">{event.desc}</p>
          </div>

          {/* Tabs: lotes / transações */}
          <div className="card overflow-hidden">
            <div className="flex border-b border-line">
              {[
                { k: 'lotes', label: 'Lotes (follow-ons)', icon: Boxes },
                { k: 'tx', label: 'Transações on-chain', icon: Layers },
              ].map((t) => (
                <button
                  key={t.k}
                  onClick={() => setTab(t.k)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px ${
                    tab === t.k
                      ? 'border-up text-zinc-100'
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <t.icon size={15} /> {t.label}
                </button>
              ))}
            </div>

            {tab === 'lotes' ? (
              <div className="p-4">
                <div className="space-y-2">
                  {event.lotes.map((l, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-4 rounded-lg border p-3 ${
                        l.open ? 'border-up/40 bg-up/5' : 'border-line bg-panel-2'
                      }`}
                    >
                      <div className="grid place-items-center h-9 w-9 rounded-lg bg-panel-3 border border-line num text-sm font-semibold text-zinc-300">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-zinc-200">{l.lote}</span>
                          {l.open && (
                            <span className="chip border-up/30 bg-up/10 text-up py-0.5">aberto</span>
                          )}
                        </div>
                        <div className="text-xs text-zinc-500">{dateBR(l.date)} · {num(l.qty)} ingressos</div>
                      </div>
                      <div className="w-28">
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1">
                          <span>vendido</span>
                          <span className="num">{Math.round(l.sold * 100)}%</span>
                        </div>
                        <ProgressBar value={l.sold} />
                      </div>
                      <div className="text-right w-24">
                        <div className="num font-semibold text-zinc-100">{brl(l.price)}</div>
                        <div className="text-[11px] text-zinc-500">preço do lote</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="divide-y divide-line/50">
                {event.trades.map((t, i) => {
                  const isBuy = t.side === 'buy'
                  return (
                    <div key={i} className="flex items-center gap-3 px-4 py-2.5 hover:bg-panel-3/30">
                      <span
                        className={`grid place-items-center h-7 w-7 rounded-md ${
                          isBuy ? 'bg-up/10 text-up' : 'bg-down/10 text-down'
                        }`}
                      >
                        {isBuy ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="num text-xs text-chain truncate">{t.hash}</span>
                          <OnChainBadge confirmations={t.confirmations} />
                        </div>
                        <div className="text-[11px] text-zinc-600 num">
                          bloco #{num(t.block)} · {t.time}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="num text-sm text-zinc-200">{num(t.qty)} × {brl(t.price)}</div>
                        <div className={`num text-[11px] ${isBuy ? 'text-up' : 'text-down'}`}>
                          {isBuy ? 'compra' : 'venda'} · {brl(t.total)}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* coluna direita: boleta + book + infos */}
        <div className="xl:col-span-4 space-y-5">
          <OrderTicket event={event} />

          {/* card infos do ativo */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold text-zinc-200 mb-2">Dados do ativo</h3>
            <InfoRow icon={Calendar} label="Data da festa" value={dateBR(event.date)} />
            <InfoRow icon={MapPin} label="Local" value={event.venue} />
            <InfoRow icon={Layers} label="Lote atual" value={event.nextLote} />
            <InfoRow
              icon={Ticket}
              label="Ingressos disponíveis"
              value={num(Math.round(event.supply * (1 - event.sold)))}
            />
            <InfoRow icon={Boxes} label="Oferta total" value={num(event.supply)} />
            <InfoRow
              icon={Layers}
              label="Capitalização"
              value={brlCompact(event.marketCap)}
              accent="text-zinc-100"
            />
            <div className="pt-3">
              <div className="flex items-center justify-between text-xs text-zinc-500 mb-1.5">
                <span>% vendido</span>
                <span className="num text-up">{Math.round(event.sold * 100)}%</span>
              </div>
              <ProgressBar value={event.sold} />
            </div>
          </div>

          <OrderBook book={event.book} lastPrice={event.price} changePct={event.changePct} />
        </div>
      </div>
    </div>
  )
}
