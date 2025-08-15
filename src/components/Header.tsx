
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Pizza, ShoppingCart, Phone } from 'lucide-react'
import { useCarrinho } from '../context/CarrinhoContext'

const Header: React.FC = () => {
  const location = useLocation()
  const { totalItens } = useCarrinho()

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="bg-gradient-to-r from-orange-600 to-red-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-orange-100 transition-colors">
            <Pizza size={32} className="text-yellow-300" />
            <div>
              <h1 className="text-xl font-bold">Pizzaria Bella Vista</h1>
              <p className="text-xs text-orange-100">Delivery Rápido</p>
            </div>
          </Link>

          {/* Navegação */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-orange-700 text-white' 
                  : 'text-orange-100 hover:bg-orange-700 hover:text-white'
              }`}
            >
              Início
            </Link>
            <Link 
              to="/cardapio" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/cardapio') 
                  ? 'bg-orange-700 text-white' 
                  : 'text-orange-100 hover:bg-orange-700 hover:text-white'
              }`}
            >
              Cardápio
            </Link>
            <Link 
              to="/contato" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/contato') 
                  ? 'bg-orange-700 text-white' 
                  : 'text-orange-100 hover:bg-orange-700 hover:text-white'
              }`}
            >
              Contato
            </Link>
          </nav>

          {/* Ações */}
          <div className="flex items-center space-x-4">
            {/* Telefone */}
            <a 
              href="tel:+5511999999999" 
              className="hidden sm:flex items-center space-x-2 text-orange-100 hover:text-white transition-colors"
            >
              <Phone size={20} />
              <span className="text-sm font-medium">(11) 99999-9999</span>
            </a>

            {/* Carrinho */}
            <Link 
              to="/carrinho" 
              className="relative bg-orange-700 hover:bg-orange-800 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <ShoppingCart size={20} />
              <span className="hidden sm:inline">Carrinho</span>
              {totalItens > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-orange-800 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                  {totalItens}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
