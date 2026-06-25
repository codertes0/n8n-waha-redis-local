import { events } from '../mock/events'
import { pct } from '../lib/format'

// Fita de cotações rolando no topo (estilo painel de bolsa).
export default function TickerTape() {
  const items = [...events, ...events] // duplica p/ loop contínuo
  return (
    <div className="border-b border-line bg-panel/90 overflow-hidden">
      <div className="flex whitespace-nowrap animate-[scroll_38s_linear_infinite] hover:[animation-play-state:paused]">
        {items.map((e, i) => {
          const up = e.changePct >= 0
          return (
            <div key={i} className="flex items-center gap-2 px-4 py-1.5 text-xs border-r border-line/60">
              <span className="font-mono font-semibold text-zinc-200">{e.ticker}</span>
              <span className="num text-zinc-400">{e.price.toFixed(2)}</span>
              <span className={`num font-medium ${up ? 'text-up' : 'text-down'}`}>
                {e.changePct === 0 ? 'IPO' : pct(e.changePct)}
              </span>
            </div>
          )
        })}
      </div>
      <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  )
}
