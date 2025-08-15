
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import Home from './pages/Home'
import Cardapio from './pages/Cardapio'
import Carrinho from './pages/Carrinho'
import Checkout from './pages/Checkout'
import Contato from './pages/Contato'
import { CarrinhoProvider } from './context/CarrinhoContext'

function App() {
  return (
    <CarrinhoProvider>
      <Router>
        <div className="min-h-screen bg-orange-50">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: { 
                background: '#ea580c', 
                color: '#fff',
                fontWeight: 'bold'
              },
              success: { 
                style: { 
                  background: '#16a34a' 
                } 
              },
              error: { 
                style: { 
                  background: '#dc2626' 
                } 
              }
            }}
          />
          
          <Header />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cardapio" element={<Cardapio />} />
            <Route path="/carrinho" element={<Carrinho />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </div>
      </Router>
    </CarrinhoProvider>
  )
}

export default App
