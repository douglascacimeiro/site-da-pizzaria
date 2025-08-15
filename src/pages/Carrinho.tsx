
import React from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useCarrinho } from '../context/CarrinhoContext'

const Carrinho: React.FC = () => {
  const { 
    itens, 
    removerItem, 
    atualizarQuantidade, 
    totalPreco, 
    totalItens 
  } = useCarrinho()

  if (itens.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Seu carrinho está vazio
            </h2>
            <p className="text-gray-600 mb-8">
              Adicione alguns produtos deliciosos do nosso cardápio
            </p>
            <Link 
              to="/cardapio"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors inline-flex items-center space-x-2"
            >
              <ArrowLeft size={20} />
              <span>Ver Cardápio</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Seu Carrinho ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
          </h1>
          <Link 
            to="/cardapio"
            className="text-orange-600 hover:text-orange-700 font-medium flex items-center space-x-2"
          >
            <ArrowLeft size={20} />
            <span>Continuar Comprando</span>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Itens do Carrinho */}
          <div className="divide-y divide-gray-200">
            {itens.map(item => (
              <div key={item.id} className="p-6 flex items-center space-x-4">
                {/* Imagem */}
                <img
                  src={item.imagem}
                  alt={item.nome}
                  className="w-16 h-16 object-cover rounded-lg"
                />

                {/* Informações do Produto */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.nome}
                  </h3>
                  <p className="text-sm text-gray-500 capitalize">
                    {item.categoria}
                  </p>
                  <p className="text-lg font-bold text-orange-600">
                    R$ {item.preco.toFixed(2)}
                  </p>
                </div>

                {/* Controles de Quantidade */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={16} className="text-gray-600" />
                  </button>
                  
                  <span className="w-8 text-center font-medium">
                    {item.quantidade}
                  </span>
                  
                  <button
                    onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={16} className="text-gray-600" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    R$ {(item.preco * item.quantidade).toFixed(2)}
                  </p>
                </div>

                {/* Botão Remover */}
                <button
                  onClick={() => removerItem(item.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-gray-50 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium text-gray-900">
                Total do Pedido:
              </span>
              <span className="text-2xl font-bold text-orange-600">
                R$ {totalPreco.toFixed(2)}
              </span>
            </div>

            {totalPreco < 30 && (
              <p className="text-sm text-gray-600 mb-4">
                Adicione mais R$ {(30 - totalPreco).toFixed(2)} para frete grátis!
              </p>
            )}

            <Link 
              to="/checkout"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-6 rounded-lg transition-colors text-center block"
            >
              Finalizar Pedido
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Carrinho
