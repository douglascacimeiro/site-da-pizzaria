
import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Truck, Star, ArrowRight } from 'lucide-react'

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-600 via-red-600 to-orange-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              As Melhores Pizzas da Cidade
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Feitas com amor e ingredientes frescos, entregues quentinhas na sua casa
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/cardapio" 
                className="bg-yellow-400 hover:bg-yellow-500 text-orange-800 font-bold py-4 px-8 rounded-lg text-lg transition-colors flex items-center justify-center space-x-2"
              >
                <span>Ver Cardápio</span>
                <ArrowRight size={20} />
              </Link>
              <a 
                href="tel:+5511999999999" 
                className="bg-transparent border-2 border-white hover:bg-white hover:text-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
              >
                Ligar Agora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Por que escolher a Bella Vista?
            </h2>
            <p className="text-lg text-gray-600">
              Compromisso com qualidade e satisfação do cliente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Entrega Rápida
              </h3>
              <p className="text-gray-600">
                Entregamos em até 35 minutos na sua região
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Ingredientes Frescos
              </h3>
              <p className="text-gray-600">
                Usamos apenas ingredientes selecionados e frescos
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Frete Grátis
              </h3>
              <p className="text-gray-600">
                Entrega gratuita para pedidos acima de R$ 30,00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Está com fome? Peça já!
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Navegue pelo nosso cardápio e faça seu pedido online
          </p>
          <Link 
            to="/cardapio" 
            className="bg-yellow-400 hover:bg-yellow-500 text-orange-800 font-bold py-4 px-8 rounded-lg text-lg transition-colors inline-flex items-center space-x-2"
          >
            <span>Fazer Pedido</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
