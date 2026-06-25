// =============================================================
//  DADOS 100% MOCKADOS — protótipo visual "Bolsa de Festas"
//  Nenhuma chamada de rede, API ou blockchain real acontece aqui.
//  Tudo é simulado para fins de demonstração visual.
// =============================================================

// Gerador pseudo-aleatório determinístico (seed) para os dados
// ficarem estáveis entre renders, sem depender de Math.random().
function seeded(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Gera uma série de preços com leve random walk em torno de um preço base.
function genSeries(base, points, volatility, seed) {
  const rnd = seeded(seed)
  const out = []
  let price = base * (0.82 + rnd() * 0.2)
  for (let i = 0; i < points; i++) {
    const drift = (base - price) * 0.04
    const shock = (rnd() - 0.5) * volatility * base
    price = Math.max(base * 0.5, price + drift + shock)
    out.push(+price.toFixed(2))
  }
  // garante que o último ponto bata com o preço atual
  return out
}

// Gera candles OHLC a partir de uma série de fechamentos.
function genCandles(base, points, volatility, seed) {
  const rnd = seeded(seed + 7)
  const candles = []
  let prevClose = base * (0.85 + rnd() * 0.15)
  for (let i = 0; i < points; i++) {
    const open = prevClose
    const drift = (base - open) * 0.05
    const close = Math.max(base * 0.5, open + drift + (rnd() - 0.5) * volatility * base)
    const high = Math.max(open, close) + rnd() * volatility * base * 0.6
    const low = Math.min(open, close) - rnd() * volatility * base * 0.6
    candles.push({
      i,
      open: +open.toFixed(2),
      close: +close.toFixed(2),
      high: +high.toFixed(2),
      low: +Math.max(0.5, low).toFixed(2),
      vol: Math.round(40 + rnd() * 260),
    })
    prevClose = close
  }
  return candles
}

// Endereços/hashes fake estilo blockchain.
const HEX = '0123456789abcdef'
function fakeHex(len, seed) {
  const rnd = seeded(seed)
  let out = '0x'
  for (let i = 0; i < len; i++) out += HEX[Math.floor(rnd() * 16)]
  return out
}

function genTrades(seed, base, count) {
  const rnd = seeded(seed + 99)
  const sides = ['buy', 'sell']
  const out = []
  let minutes = 0
  for (let i = 0; i < count; i++) {
    minutes += Math.floor(rnd() * 7) + 1
    const side = sides[Math.floor(rnd() * 2)]
    const qty = Math.floor(rnd() * 40) + 1
    const price = +(base * (0.96 + rnd() * 0.08)).toFixed(2)
    out.push({
      hash: fakeHex(8, seed + i * 13) + '...' + fakeHex(4, seed + i * 31).slice(2),
      fullHash: fakeHex(40, seed + i * 13),
      side,
      qty,
      price,
      total: +(qty * price).toFixed(2),
      time: `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}:${String(Math.floor(rnd() * 60)).padStart(2, '0')}`,
      confirmations: Math.floor(rnd() * 40) + 12,
      block: 18_400_000 + Math.floor(rnd() * 90000),
    })
  }
  return out
}

function genOrderBook(seed, mid) {
  const rnd = seeded(seed + 55)
  const bids = []
  const asks = []
  let cumB = 0
  let cumA = 0
  for (let i = 0; i < 9; i++) {
    const bp = +(mid * (1 - (i + 1) * 0.004 - rnd() * 0.002)).toFixed(2)
    const ap = +(mid * (1 + (i + 1) * 0.004 + rnd() * 0.002)).toFixed(2)
    const bq = Math.floor(rnd() * 120) + 5
    const aq = Math.floor(rnd() * 120) + 5
    cumB += bq
    cumA += aq
    bids.push({ price: bp, qty: bq, cum: cumB })
    asks.push({ price: ap, qty: aq, cum: cumA })
  }
  return { bids, asks }
}

// ---- Definição base das festas (ativos) ----
const RAW = [
  {
    ticker: 'TMRW3',
    name: 'Tomorrowland Brasil',
    genre: 'Eletrônica',
    venue: 'Parque Maeda · Itu/SP',
    date: '2026-10-09',
    price: 487.5,
    changePct: 6.42,
    base: 460,
    vol: 1_284_900,
    supply: 60000,
    sold: 0.78,
    type: 'follow-on',
    nextLote: 'Lote 4 · abre 12/07',
    desc: 'O maior festival de música eletrônica do mundo desembarca no Brasil. Ativo de altíssima liquidez.',
  },
  {
    ticker: 'LOLLA11',
    name: 'Lollapalooza',
    genre: 'Rock / Indie',
    venue: 'Autódromo de Interlagos · SP',
    date: '2026-03-27',
    price: 312.0,
    changePct: -2.18,
    base: 320,
    vol: 982_300,
    supply: 100000,
    sold: 0.91,
    type: 'follow-on',
    nextLote: 'Lote 5 · abre 02/08',
    desc: 'Festival multi-palco com line-up internacional. Histórico de valorização entre lotes.',
  },
  {
    ticker: 'GREEN4',
    name: 'GreenValley Open Air',
    genre: 'Eletrônica',
    venue: 'Camboriú/SC',
    date: '2026-12-28',
    price: 540.0,
    changePct: 9.13,
    base: 500,
    vol: 1_540_200,
    supply: 25000,
    sold: 0.64,
    type: 'follow-on',
    nextLote: 'Lote 3 · abre 20/07',
    desc: 'Réveillon no clube eleito o melhor do mundo. Demanda explosiva na virada de ano.',
  },
  {
    ticker: 'WRNG3',
    name: 'Warung Day Festival',
    genre: 'Eletrônica',
    venue: 'Itajaí/SC',
    date: '2026-11-15',
    price: 398.0,
    changePct: 3.27,
    base: 385,
    vol: 612_400,
    supply: 18000,
    sold: 0.55,
    type: 'follow-on',
    nextLote: 'Lote 2 · abre 28/06',
    desc: 'Day festival à beira-mar. Público fiel e tickets que esgotam rápido.',
  },
  {
    ticker: 'JADE3',
    name: 'Jaguariúna Rodeo (Sertanejo)',
    genre: 'Sertanejo',
    venue: 'Jaguariúna/SP',
    date: '2026-09-19',
    price: 178.5,
    changePct: 4.85,
    base: 170,
    vol: 743_100,
    supply: 120000,
    sold: 0.42,
    type: 'follow-on',
    nextLote: 'Lote 3 · abre 15/07',
    desc: 'Maior festa sertaneja do país. Volume alto, ticket acessível, base de fãs gigantesca.',
  },
  {
    ticker: 'BAILE5',
    name: 'Baile da DZ7',
    genre: 'Funk',
    venue: 'Paraisópolis · SP',
    date: '2026-07-26',
    price: 64.0,
    changePct: 12.4,
    base: 58,
    vol: 421_800,
    supply: 8000,
    sold: 0.88,
    type: 'follow-on',
    nextLote: 'Lote final · abre 30/06',
    desc: 'Baile de favela mais famoso de SP. Ativo de pequeno cap, alta volatilidade.',
  },
  {
    ticker: 'ROCK11',
    name: 'Rock in Rio',
    genre: 'Rock',
    venue: 'Cidade do Rock · RJ',
    date: '2027-09-04',
    price: 425.0,
    changePct: 1.04,
    base: 420,
    vol: 2_104_500,
    supply: 700000,
    sold: 0.31,
    type: 'follow-on',
    nextLote: 'Lote 2 · abre 10/09',
    desc: 'Blue chip dos festivais. Maior capitalização de mercado da bolsa de festas.',
  },
  {
    ticker: 'AFRO3',
    name: 'Afropunk São Paulo',
    genre: 'Black Music',
    venue: 'Memorial da América Latina · SP',
    date: '2026-11-08',
    price: 142.0,
    changePct: -4.71,
    base: 150,
    vol: 188_700,
    supply: 14000,
    sold: 0.49,
    type: 'follow-on',
    nextLote: 'Lote 2 · abre 18/07',
    desc: 'Cultura, música e atitude. Ativo de nicho com público engajado.',
  },
  // --- IPOs recentes / agendados ---
  {
    ticker: 'NEON3',
    name: 'NeonJungle Festival',
    genre: 'Eletrônica',
    venue: 'Fazenda Vista Alegre · SP',
    date: '2027-01-24',
    price: 220.0,
    changePct: 0,
    base: 220,
    vol: 0,
    supply: 22000,
    sold: 0.0,
    type: 'ipo',
    ipoAt: '2026-06-28T20:00:00',
    nextLote: 'IPO · estreia 28/06',
    desc: 'Estreia na bolsa. Festival imersivo na selva com tecnologia neon. Preço de abertura definido.',
  },
  {
    ticker: 'SUNS3',
    name: 'SunSet Beach Club',
    genre: 'Eletrônica',
    venue: 'Praia de Jurerê · SC',
    date: '2027-02-14',
    price: 290.0,
    changePct: 0,
    base: 290,
    vol: 0,
    supply: 9000,
    sold: 0.0,
    type: 'ipo',
    ipoAt: '2026-07-02T18:00:00',
    nextLote: 'IPO · estreia 02/07',
    desc: 'Pôr do sol, house music e exclusividade. Oferta inicial limitada de ingressos.',
  },
  {
    ticker: 'TRAP7',
    name: 'TrapLand Brasil',
    genre: 'Trap / Hip-Hop',
    venue: 'Allianz Parque · SP',
    date: '2026-12-06',
    price: 155.0,
    changePct: 0,
    base: 155,
    vol: 0,
    supply: 40000,
    sold: 0.0,
    type: 'ipo',
    ipoAt: '2026-06-26T21:00:00',
    nextLote: 'IPO · estreia 26/06',
    desc: 'A nova geração do trap nacional e internacional num só palco. IPO mais aguardado do mês.',
  },
  {
    ticker: 'PAGO3',
    name: 'Pagode do Tardezinha',
    genre: 'Pagode',
    venue: 'Jeunesse Arena · RJ',
    date: '2026-08-23',
    price: 98.0,
    changePct: 7.6,
    base: 92,
    vol: 356_200,
    supply: 30000,
    sold: 0.71,
    type: 'follow-on',
    nextLote: 'Lote 4 · abre 05/07',
    desc: 'Pagode raiz com a galera. Ativo defensivo, baixa volatilidade e boa liquidez.',
  },
]

// ---- Lotes (follow-ons) por ticker ----
const LOTES = {
  TMRW3: [
    { lote: 'Lote 1 (IPO)', price: 290, date: '2025-11-02', sold: 1, qty: 12000 },
    { lote: 'Lote 2', price: 360, date: '2026-01-15', sold: 1, qty: 16000 },
    { lote: 'Lote 3', price: 430, date: '2026-04-20', sold: 0.92, qty: 20000 },
    { lote: 'Lote 4', price: 487, date: '2026-07-12', sold: 0, qty: 12000, open: true },
  ],
  default: [
    { lote: 'Lote 1 (IPO)', price: null, date: '2025-12-01', sold: 1, qty: 10000 },
    { lote: 'Lote 2', price: null, date: '2026-02-10', sold: 1, qty: 14000 },
    { lote: 'Lote 3', price: null, date: '2026-05-05', sold: 0.7, qty: 12000, open: true },
  ],
}

function buildLotes(e) {
  if (LOTES[e.ticker]) return LOTES[e.ticker]
  // gera lotes proporcionais ao preço atual
  return LOTES.default.map((l, idx) => ({
    ...l,
    price: +(e.base * (0.62 + idx * 0.18)).toFixed(2),
  }))
}

// ---- Monta o objeto final exportado ----
export const events = RAW.map((e, idx) => {
  const seed = 1000 + idx * 37
  const spark = genSeries(e.base, 28, 0.025, seed)
  return {
    ...e,
    id: e.ticker.toLowerCase(),
    spark,
    candles: genCandles(e.base, 60, 0.03, seed),
    line: genSeries(e.base, 90, 0.022, seed + 3).map((v, i) => ({ i, price: v })),
    book: genOrderBook(seed, e.price),
    trades: genTrades(seed, e.price, 14),
    lotes: buildLotes(e),
    marketCap: Math.round(e.price * e.supply),
    contract: fakeHex(40, seed + 500),
  }
})

export const getEvent = (id) => events.find((e) => e.id === id)

export const ipos = events.filter((e) => e.type === 'ipo')
export const followOns = events.filter((e) => e.type === 'follow-on')

// Índice geral "IFST" (Índice Festas) — mockado
export const marketIndex = {
  symbol: 'IFST',
  value: 12847.32,
  changePct: 2.84,
  series: genSeries(12500, 80, 0.012, 4242).map((v, i) => ({ i, price: v })),
}

// =============================================================
//  CARTEIRA (wallet) mockada
// =============================================================
export const wallet = {
  address: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9f3c',
  shortAddress: '0x1a2b...9f3c',
  balanceBRL: 18420.55,
  network: 'FestaChain',
  ens: 'foliao.festa.eth',
  holdings: [
    { ticker: 'TMRW3', qty: 4, avgPrice: 430.0 },
    { ticker: 'GREEN4', qty: 2, avgPrice: 500.0 },
    { ticker: 'BAILE5', qty: 10, avgPrice: 58.0 },
    { ticker: 'ROCK11', qty: 1, avgPrice: 420.0 },
    { ticker: 'JADE3', qty: 8, avgPrice: 170.0 },
  ].map((h) => {
    const ev = events.find((e) => e.ticker === h.ticker)
    const current = ev ? ev.price : h.avgPrice
    const cost = h.qty * h.avgPrice
    const value = h.qty * current
    return {
      ...h,
      name: ev?.name,
      id: ev?.id,
      genre: ev?.genre,
      current,
      cost: +cost.toFixed(2),
      value: +value.toFixed(2),
      pnl: +(value - cost).toFixed(2),
      pnlPct: +(((value - cost) / cost) * 100).toFixed(2),
    }
  }),
  txHistory: [
    { type: 'buy', ticker: 'TMRW3', qty: 2, price: 430, time: '2026-06-22 14:02', hash: '0x9f2a4c1b8e3d7a6f5c2b1d0e9f8a7b6c5d4e3f21', conf: 128 },
    { type: 'buy', ticker: 'GREEN4', qty: 2, price: 500, time: '2026-06-20 09:47', hash: '0x3c1e8b7d2a9f4c6e1b0d5a8f3e2c7b9d4a6f1e80', conf: 342 },
    { type: 'sell', ticker: 'LOLLA11', qty: 3, price: 318, time: '2026-06-18 19:31', hash: '0x7d4f1a9c3e8b2d6f0a5c1e9b7d3f2a8c6e4b1d05', conf: 511 },
    { type: 'buy', ticker: 'BAILE5', qty: 10, price: 58, time: '2026-06-15 23:10', hash: '0x1b9e7c4a2f8d3b6e1c0a5f9d8b7e2c4a6d3f1b09', conf: 803 },
    { type: 'buy', ticker: 'JADE3', qty: 8, price: 170, time: '2026-06-12 11:25', hash: '0x5a3c9f1e7b2d4a8c6e0b1d3f9a7c2e4b8d6f1a30', conf: 1024 },
    { type: 'deposit', ticker: '—', qty: null, price: null, brl: 10000, time: '2026-06-10 08:00', hash: '0x2f8b4d6a1c9e3b7d5f0a2c4e8b1d9f3a7c5e2b41', conf: 1500 },
  ],
}

// Totais agregados da carteira
export const walletTotals = (() => {
  const invested = wallet.holdings.reduce((a, h) => a + h.cost, 0)
  const value = wallet.holdings.reduce((a, h) => a + h.value, 0)
  return {
    invested: +invested.toFixed(2),
    value: +value.toFixed(2),
    pnl: +(value - invested).toFixed(2),
    pnlPct: +(((value - invested) / invested) * 100).toFixed(2),
    patrimony: +(value + wallet.balanceBRL).toFixed(2),
  }
})()
