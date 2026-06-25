import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import { WalletProvider } from './components/WalletContext'
import Market from './pages/Market'
import EventDetail from './pages/EventDetail'
import IPO from './pages/IPO'
import Wallet from './pages/Wallet'
import NotFound from './pages/NotFound'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WalletProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Market />} />
            <Route path="/ativo/:id" element={<EventDetail />} />
            <Route path="/ipo" element={<IPO />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </WalletProvider>
  </React.StrictMode>
)
