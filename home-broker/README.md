# 🎟️ FestaBroker — Bolsa de Festas

Protótipo **100% visual** de um *home broker* para negociação de ingressos de festas,
com estética de terminal de trading profissional + toques de blockchain.

> ⚠️ **Demonstração apenas.** Não há backend, API, persistência nem blockchain real.
> Todos os dados (preços, variações, hashes, endereços de wallet) são **fictícios e
> mockados** em `src/mock/events.js`. Nada privado/sensível é usado.

## 🧠 Conceito

É uma "bolsa de valores de festas":

| Bolsa | Festas |
|-------|--------|
| IPO (abertura de capital) | Estreia de uma festa no mercado |
| Follow-on (nova oferta) | Lançamento de um novo **lote** de ingressos |
| Ação / ativo | O **ingresso** |
| Ticker B3 (ex: `PETR4`) | Ticker da festa (`TMRW3`, `LOLLA11`, `GREEN4`…) |

## 🖥️ Telas

1. **Mercado** (`/`) — tabela de festas como ações: ticker, preço, variação %,
   volume, mini-sparkline, filtros (em alta / IPOs / follow-ons) e índice `IFST`.
2. **Detalhe do ativo** (`/ativo/:id`) — gráfico candlestick/linha com seletor de
   período, **book de ofertas**, **boleta** de compra/venda, card de dados do ativo,
   aba de **lotes (follow-ons)** e **transações on-chain** (hash + confirmações).
3. **IPOs** (`/ipo`) — abertura de capital de festas novas com **countdown** ao vivo,
   preço de estreia e lista de próximos IPOs agendados.
4. **Carteira** (`/wallet`) — posições (ingressos), lucro/prejuízo por ativo, alocação,
   saldo, QR fake, endereço cripto e histórico de transações com hashes.

## 🛠️ Stack

- **React 18** + **Vite**
- **TailwindCSS** (dark mode, acentos neon)
- **Recharts** (gráficos)
- **lucide-react** (ícones)
- **react-router-dom** (navegação)

## ▶️ Como rodar

```bash
cd home-broker
npm install
npm run dev      # abre em http://localhost:5173
```

Build de produção:

```bash
npm run build
npm run preview
```

## 📁 Estrutura

```
home-broker/
├── src/
│   ├── mock/events.js        # todos os dados fictícios + geradores
│   ├── lib/format.js         # formatação BRL, %, datas
│   ├── components/           # Layout, PriceChart, OrderBook, OrderTicket, ui...
│   └── pages/                # Market, EventDetail, IPO, Wallet
└── ...
```

---

Feito como protótipo de demonstração visual. Foco total na aparência. 🎶
