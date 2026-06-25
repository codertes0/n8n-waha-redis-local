import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Rocket, Calendar, MapPin, Ticket, Clock, Zap, TrendingUp, Music } from 'lucide-react'
import { ipos, events } from '../mock/events'
import { brl, brlCompact, num, dateBR } from '../lib/format'
import { GenreTag, TickerLogo, ChangePill } from '../components/ui'

// Countdown ao vivo até a data de IPO (apenas visual).
function useCountdown(target) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, new Date(target) - now)
  const d = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return { d, h, m, s, done: diff === 0 }
}

function CountUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="num text-2xl md:text-3xl font-bold text-zinc-100 bg-panel-2 border border-line rounded-lg px-3 py-2 min-w-[58px] text-center">
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-[10px] uppercase tracking-wide text-zinc-500 mt-1">{label}</span>
    </div>
  )
}

function FeaturedIPO({ event }) {
  const c = useCountdown(event.ipoAt)
  return (
    <div className="card p-6 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-chain/10 blur-3xl pointer-events-none" />
      <div className="relative flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <span className="chip border-chain/30 bg-chain/10 text-chain">
            <Rocket size={13} /> IPO em destaque
          </span>
          <div className="flex items-center gap-3 mt-3">
            <TickerLogo ticker={event.ticker} size={52} />
            <div>
              <h2 className="text-2xl font-bold text-zinc-100 font-mono">{event.ticker}</h2>
              <p className="text-zinc-400 text-sm">{event.name}</p>
            </div>
          </div>
          <p className="text-sm text-zinc-400 mt-3 max-w-lg leading-relaxed">{event.desc}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5">
            <Field icon={Calendar} label="Data da festa" value={dateBR(event.date)} />
            <Field icon={MapPin} label="Local" value={event.venue} />
            <Field icon={Ticket} label="Ingressos ofertados" value={num(event.supply)} />
            <Field icon={Zap} label="Preço de estreia" value={brl(event.price)} accent="text-up" />
            <Field icon={TrendingUp} label="Captação alvo" value={brlCompact(event.price * event.supply)} />
            <Field icon={Music} label="Gênero" custom={<div className="mt-0.5"><GenreTag genre={event.genre} /></div>} />
          </div>
        </div>

        {/* countdown */}
        <div className="lg:w-72 shrink-0 flex flex-col justify-center items-center gap-4 border-t lg:border-t-0 lg:border-l border-line pt-5 lg:pt-0 lg:pl-6">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Clock size={15} className="text-chain" /> Estreia em
          </div>
          <div className="flex items-center gap-2">
            <CountUnit value={c.d} label="dias" />
            <span className="text-zinc-600 text-xl pb-5">:</span>
            <CountUnit value={c.h} label="hrs" />
            <span className="text-zinc-600 text-xl pb-5">:</span>
            <CountUnit value={c.m} label="min" />
            <span className="text-zinc-600 text-xl pb-5">:</span>
            <CountUnit value={c.s} label="seg" />
          </div>
          <button className="btn w-full py-3 bg-chain text-white hover:bg-chain/90 text-sm">
            <Rocket size={16} /> Reservar na estreia
          </button>
          <p className="text-[11px] text-zinc-600 text-center">
            Reserva sem custo · alocação garantida por ordem on-chain
          </p>
        </div>
      </div>
    </div>
  )
}

function Field({ icon: Icon, label, value, accent, custom }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-zinc-500">
        <Icon size={12} /> {label}
      </div>
      {custom || <div className={`num text-sm font-medium mt-0.5 ${accent || 'text-zinc-200'}`}>{value}</div>}
    </div>
  )
}

export default function IPO() {
  const featured = ipos[0]
  const rest = ipos.slice(1)
  const recentDebuts = events
    .filter((e) => e.type === 'follow-on')
    .sort((a, b) => b.changePct - a.changePct)
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100 tracking-tight flex items-center gap-2">
          <Rocket className="text-chain" size={24} /> IPOs & Novas Ofertas
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Abertura de capital de festas novas no mercado · participe da estreia do ativo
        </p>
      </div>

      {featured && <FeaturedIPO event={featured} />}

      {/* próximos IPOs agendados */}
      <div>
        <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wide mb-3">
          Próximos IPOs agendados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rest.map((e) => (
            <ScheduledCard key={e.id} event={e} />
          ))}
        </div>
      </div>

      {/* estreias recentes que valorizaram */}
      <div>
        <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wide mb-3">
          Estreias recentes em alta
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {recentDebuts.map((e) => (
            <Link
              key={e.id}
              to={`/ativo/${e.id}`}
              className="card p-4 hover:border-up/40 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <TickerLogo ticker={e.ticker} />
                <div className="min-w-0">
                  <div className="font-mono font-semibold text-zinc-100 text-sm">{e.ticker}</div>
                  <div className="text-xs text-zinc-500 truncate">{e.name}</div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="num text-zinc-100 font-semibold">{brl(e.price)}</span>
                <ChangePill value={e.changePct} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function ScheduledCard({ event }) {
  const c = useCountdown(event.ipoAt)
  return (
    <Link
      to={`/ativo/${event.id}`}
      className="card p-4 hover:border-chain/40 transition-colors flex items-center gap-4"
    >
      <TickerLogo ticker={event.ticker} size={44} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-zinc-100">{event.ticker}</span>
          <GenreTag genre={event.genre} />
        </div>
        <div className="text-xs text-zinc-500 truncate">{event.name}</div>
        <div className="text-xs text-zinc-600 mt-1 flex items-center gap-1">
          <Calendar size={11} /> {dateBR(event.date)} · {event.venue}
        </div>
      </div>
      <div className="text-right shrink-0">
        <div className="num text-zinc-100 font-semibold">{brl(event.price)}</div>
        <div className="num text-xs text-chain flex items-center gap-1 justify-end mt-0.5">
          <Clock size={11} /> {c.d}d {String(c.h).padStart(2, '0')}h
        </div>
      </div>
    </Link>
  )
}
