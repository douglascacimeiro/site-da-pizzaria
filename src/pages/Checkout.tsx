
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreditCard, Smartphone, DollarSign, MapPin, User, Phone } from 'lucide-react'
import { useCarrinho } from '../context/CarrinhoContext'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

const Checkout: React.FC = () => {
  const { itens, totalPreco, limparCarrinho } = useCarrinho()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  
  const [dadosCliente, setDadosCliente] = useState({
    nome: '',
    telefone: '',
    endereco: '',
    observacoes: ''
  })
  
  const [formaPagamento, setFormaPagamento] = useState('dinheiro')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setDadosCliente(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const gerarNumeroPedido = () => {
    return `PED-${Date.now().toString().slice(-6)}`
  }

  const handleFinalizarPedido = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!dadosCliente.nome || !dadosCliente.telefone || !dadosCliente.endereco) {
      toast.error('Por favor, preencha todos os campos obrigatórios')
      return
    }

    setLoading(true)

    try {
      const pedido = {
        numeroPedido: gerarNumeroPedido(),
        cliente: dadosCliente,
        itens: itens.map(item => ({
          nome: item.nome,
          preco: item.preco,
          quantidade: item.quantidade,
          subtotal: item.preco * item.quantidade
        })),
        total: totalPreco,
        status: 'pendente',
        formaPagamento,
        tempoEstimado: 35,
        criador: 'cliente',
        criadoEm: new Date().toISOString(),
        atualizadoEm: new Date().toISOString()
      }

      await lumi.entities.pedidos.create(pedido)
      
      toast.success(`Pedido ${pedido.numeroPedido} realizado com sucesso!`)
      limparCarrinho()
      navigate('/')
      
    } catch (error) {
      console.error('Erro ao finalizar pedido:', error)
      toast.error('Erro ao finalizar pedido. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  if (itens.length === 0) {
    navigate('/carrinho')
    return null
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Finalizar Pedido
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulário */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Dados de Entrega
            </h2>

            <form onSubmit={handleFinalizarPedido} className="space-y-4">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User size={16} className="inline mr-2" />
                  Nome Completo *
                </label>
                <input
                  type="text"
                  name="nome"
                  value={dadosCliente.nome}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Seu nome completo"
                />
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone size={16} className="inline mr-2" />
                  Telefone *
                </label>
                <input
                  type="tel"
                  name="telefone"
                  value={dadosCliente.telefone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="(11) 99999-9999"
                />
              </div>

              {/* Endereço */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin size={16} className="inline mr-2" />
                  Endereço Completo *
                </label>
                <input
                  type="text"
                  name="endereco"
                  value={dadosCliente.endereco}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Rua, número, bairro, cidade"
                />
              </div>

              {/* Observações */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Observações
                </label>
                <textarea
                  name="observacoes"
                  value={dadosCliente.observacoes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Ponto de referência, complemento, etc."
                />
              </div>

              {/* Forma de Pagamento */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Forma de Pagamento
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="formaPagamento"
                      value="dinheiro"
                      checked={formaPagamento === 'dinheiro'}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                      className="text-orange-600"
                    />
                    <DollarSign size={20} className="text-green-600" />
                    <span>Dinheiro</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="formaPagamento"
                      value="cartao"
                      checked={formaPagamento === 'cartao'}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                      className="text-orange-600"
                    />
                    <CreditCard size={20} className="text-blue-600" />
                    <span>Cartão (Débito/Crédito)</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="formaPagamento"
                      value="pix"
                      checked={formaPagamento === 'pix'}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                      className="text-orange-600"
                    />
                    <Smartphone size={20} className="text-purple-600" />
                    <span>PIX</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-colors"
              >
                {loading ? 'Finalizando...' : 'Confirmar Pedido'}
              </button>
            </form>
          </div>

          {/* Resumo do Pedido */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Resumo do Pedido
            </h2>

            <div className="space-y-4 mb-6">
              {itens.map(item => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.nome}</p>
                    <p className="text-sm text-gray-600">
                      Qtd: {item.quantidade} x R$ {item.preco.toFixed(2)}
                    </p>
                  </div>
                  <p className="font-bold">
                    R$ {(item.preco * item.quantidade).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span className="text-orange-600">R$ {totalPreco.toFixed(2)}</span>
              </div>
              
              <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-orange-800">
                  <strong>Tempo estimado:</strong> 35 minutos
                </p>
                {totalPreco >= 30 ? (
                  <p className="text-sm text-green-600 font-medium">
                    ✓ Frete grátis
                  </p>
                ) : (
                  <p className="text-sm text-orange-600">
                    Taxa de entrega: R$ 5,00
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
