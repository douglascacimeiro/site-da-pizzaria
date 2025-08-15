
import React, { useState, useEffect } from 'react'
import { Plus, Star, Tag } from 'lucide-react'
import { lumi } from '../lib/lumi'
import { useCarrinho } from '../context/CarrinhoContext'
import toast from 'react-hot-toast'

interface Produto {
  _id: string
  nome: string
  descricao: string
  preco: number
  categoria: string
  imagem: string
  disponivel: boolean
  promocao?: boolean
  precoOriginal?: number
  ingredientes?: string[]
}

const Cardapio: React.FC = () => {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)
  const [categoriaAtiva, setCategoriaAtiva] = useState('todas')
  const { adicionarItem } = useCarrinho()

  useEffect(() => {
    carregarProdutos()
  }, [])

  const carregarProdutos = async () => {
    try {
      const { list } = await lumi.entities.produtos.list()
      setProdutos(list.filter((produto: Produto) => produto.disponivel))
    } catch (error) {
      console.error('Erro ao carregar produtos:', error)
      toast.error('Erro ao carregar o cardápio')
    } finally {
      setLoading(false)
    }
  }

  const categorias = [
    { id: 'todas', nome: 'Todas' },
    { id: 'pizza', nome: 'Pizzas' },
    { id: 'bebida', nome: 'Bebidas' },
    { id: 'sobremesa', nome: 'Sobremesas' }
  ]

  const produtosFiltrados = categoriaAtiva === 'todas' 
    ? produtos 
    : produtos.filter(produto => produto.categoria === categoriaAtiva)

  const handleAdicionarCarrinho = (produto: Produto) => {
    adicionarItem(produto)
    toast.success(`${produto.nome} adicionado ao carrinho!`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nosso Cardápio
          </h1>
          <p className="text-lg text-gray-600">
            Escolha entre nossas deliciosas opções
          </p>
        </div>

        {/* Filtros de Categoria */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categorias.map(categoria => (
            <button
              key={categoria.id}
              onClick={() => setCategoriaAtiva(categoria.id)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                categoriaAtiva === categoria.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-orange-100 border border-gray-300'
              }`}
            >
              {categoria.nome}
            </button>
          ))}
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtosFiltrados.map(produto => (
            <div key={produto._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Imagem */}
              <div className="relative">
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="w-full h-48 object-cover"
                />
                {produto.promocao && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                    <Tag size={12} />
                    <span>PROMOÇÃO</span>
                  </div>
                )}
              </div>

              {/* Conteúdo */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {produto.nome}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {produto.descricao}
                </p>

                {/* Ingredientes */}
                {produto.ingredientes && produto.ingredientes.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Ingredientes:</p>
                    <p className="text-xs text-gray-600">
                      {produto.ingredientes.join(', ')}
                    </p>
                  </div>
                )}

                {/* Preço */}
                <div className="flex items-center justify-between">
                  <div>
                    {produto.promocao && produto.precoOriginal ? (
                      <div>
                        <span className="text-lg font-bold text-green-600">
                          R$ {produto.preco.toFixed(2)}
                        </span>
                        <span className="text-sm text-gray-500 line-through ml-2">
                          R$ {produto.precoOriginal.toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-lg font-bold text-gray-900">
                        R$ {produto.preco.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAdicionarCarrinho(produto)}
                    className="bg-orange-600 hover:bg-orange-700 text-white p-2 rounded-full transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {produtosFiltrados.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum produto encontrado nesta categoria.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cardapio
