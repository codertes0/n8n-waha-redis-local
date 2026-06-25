import { Link } from 'react-router-dom'
import { Ghost } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <Ghost size={48} className="mx-auto text-zinc-600" />
      <h1 className="text-xl font-bold text-zinc-200 mt-4">Ativo fora do pregão</h1>
      <p className="text-sm text-zinc-500 mt-1">A página que você procura não foi listada.</p>
      <Link
        to="/"
        className="btn mt-5 px-4 py-2 bg-up text-black text-sm hover:bg-up/90 inline-flex"
      >
        Voltar ao mercado
      </Link>
    </div>
  )
}
