import { createContext, useContext, useState } from 'react'
import { wallet as mockWallet } from '../mock/events'

// Estado simples e mockado da conexão da wallet (apenas visual).
const WalletCtx = createContext(null)

export function WalletProvider({ children }) {
  const [connected, setConnected] = useState(true)
  const value = {
    ...mockWallet,
    connected,
    connect: () => setConnected(true),
    disconnect: () => setConnected(false),
  }
  return <WalletCtx.Provider value={value}>{children}</WalletCtx.Provider>
}

export const useWallet = () => useContext(WalletCtx)
