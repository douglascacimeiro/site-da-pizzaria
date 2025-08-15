
import React, { createContext, useContext, useState, ReactNode } from 'react'

interface ItemCarrinho {
  id: string
  nome: string
  preco: number
  quantidade: number
  imagem: string
  categoria: string
}

interface CarrinhoContextType {
  itens: ItemCarrinho[]
  adicionarItem: (produto: any) => void
  removerItem: (id: string) => void
  atualizarQuantidade: (id: string, quantidade: number) => void
  limparCarrinho: () => void
  totalItens: number
  totalPreco: number
}

const CarrinhoContext = createContext<CarrinhoContextType | undefined>(undefined)

export const useCarrinho = () => {
  const context = useContext(CarrinhoContext)
  if (!context) {
    throw new Error('useCarrinho deve ser usado dentro de CarrinhoProvider')
  }
  return context
}

interface CarrinhoProviderProps {
  children: ReactNode
}

export const CarrinhoProvider: React.FC<CarrinhoProviderProps> = ({ children }) => {
  const [itens, setItens] = useState<ItemCarrinho[]>([])

  const adicionarItem = (produto: any) => {
    setItens(prevItens => {
      const itemExistente = prevItens.find(item => item.id === produto._id)
      
      if (itemExistente) {
        return prevItens.map(item =>
          item.id === produto._id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      } else {
        return [...prevItens, {
          id: produto._id,
          nome: produto.nome,
          preco: produto.preco,
          quantidade: 1,
          imagem: produto.imagem,
          categoria: produto.categoria
        }]
      }
    })
  }

  const removerItem = (id: string) => {
    setItens(prevItens => prevItens.filter(item => item.id !== id))
  }

  const atualizarQuantidade = (id: string, quantidade: number) => {
    if (quantidade <= 0) {
      removerItem(id)
      return
    }
    
    setItens(prevItens =>
      prevItens.map(item =>
        item.id === id ? { ...item, quantidade } : item
      )
    )
  }

  const limparCarrinho = () => {
    setItens([])
  }

  const totalItens = itens.reduce((total, item) => total + item.quantidade, 0)
  const totalPreco = itens.reduce((total, item) => total + (item.preco * item.quantidade), 0)

  return (
    <CarrinhoContext.Provider value={{
      itens,
      adicionarItem,
      removerItem,
      atualizarQuantidade,
      limparCarrinho,
      totalItens,
      totalPreco
    }}>
      {children}
    </CarrinhoContext.Provider>
  )
}
