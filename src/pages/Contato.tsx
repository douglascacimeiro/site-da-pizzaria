
import React from 'react'
import { MapPin, Phone, Clock, Instagram, Mail, MessageSquare } from 'lucide-react'

const Contato: React.FC = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Entre em Contato
          </h1>
          <p className="text-lg text-gray-600">
            Estamos aqui para atender você da melhor forma!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informações de Contato */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h2>

              <div className="space-y-6">
                {/* Telefone */}
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Phone className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Telefone para Pedidos
                    </h3>
                    <a 
                      href="tel:+5511999999999" 
                      className="text-orange-600 hover:text-orange-700 font-medium"
                    >
                      (11) 99999-9999
                    </a>
                    <p className="text-sm text-gray-600">
                      Ligue e faça seu pedido agora mesmo!
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <MessageSquare className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      WhatsApp
                    </h3>
                    <a 
                      href="https://wa.me/5511999999999" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      (11) 99999-9999
                    </a>
                    <p className="text-sm text-gray-600">
                      Peça pelo WhatsApp de forma rápida!
                    </p>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start space-x-4">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <Instagram className="text-pink-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Instagram
                    </h3>
                    <a 
                      href="https://www.instagram.com/eae_d0uglao/profilecard/?igsh=MWplcWR3bndpaGsweg=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:text-pink-700 font-medium"
                    >
                      @eae_d0uglao
                    </a>
                    <p className="text-sm text-gray-600">
                      Siga-nos para novidades e promoções!
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Mail className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Email
                    </h3>
                    <a 
                      href="mailto:contato@pizzariabellavista.com.br" 
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      contato@pizzariabellavista.com.br
                    </a>
                    <p className="text-sm text-gray-600">
                      Envie suas dúvidas e sugestões
                    </p>
                  </div>
                </div>

                {/* Endereço */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-100 p-3 rounded-full">
                    <MapPin className="text-red-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Endereço
                    </h3>
                    <p className="text-gray-700 font-medium">
                      Rua das Pizzas, 123 - Centro
                    </p>
                    <p className="text-gray-700">
                      São Paulo - SP, CEP: 01234-567
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Venha conhecer nossa pizzaria!
                    </p>
                  </div>
                </div>

                {/* Horário */}
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Clock className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Horário de Funcionamento
                    </h3>
                    <div className="text-gray-700 space-y-1">
                      <p><strong>Segunda a Quinta:</strong> 18h às 23h</p>
                      <p><strong>Sexta a Domingo:</strong> 18h às 00h</p>
                      <p className="text-sm text-red-600 font-medium">
                        Fechado às segundas-feiras
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Redes Sociais em Destaque */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg shadow-md p-6 text-white">
              <h3 className="text-xl font-bold mb-4">
                Siga-nos nas Redes Sociais!
              </h3>
              <p className="mb-4">
                Fique por dentro das nossas novidades, promoções e pizzas especiais!
              </p>
              <a 
                href="https://www.instagram.com/eae_d0uglao/profilecard/?igsh=MWplcWR3bndpaGsweg=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-white text-orange-600 font-bold py-3 px-6 rounded-lg hover:bg-orange-50 transition-colors"
              >
                <Instagram size={24} />
                <span>Seguir no Instagram</span>
              </a>
            </div>
          </div>

          {/* Formulário de Contato */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Envie uma Mensagem
            </h2>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assunto
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option value="">Selecione um assunto</option>
                  <option value="pedido">Dúvidas sobre Pedido</option>
                  <option value="cardapio">Informações do Cardápio</option>
                  <option value="entrega">Área de Entrega</option>
                  <option value="sugestao">Sugestões</option>
                  <option value="reclamacao">Reclamações</option>
                  <option value="outros">Outros</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Digite sua mensagem aqui..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-6 rounded-lg transition-colors"
              >
                Enviar Mensagem
              </button>
            </form>

            <div className="mt-6 p-4 bg-orange-50 rounded-lg">
              <p className="text-sm text-orange-800">
                <strong>Resposta rápida:</strong> Respondemos todas as mensagens em até 2 horas durante nosso horário de funcionamento.
              </p>
            </div>
          </div>
        </div>

        {/* Mapa (Placeholder) */}
        <div className="mt-12">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-64 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">
                  Mapa da localização da pizzaria
                </p>
                <p className="text-sm text-gray-500">
                  Rua das Pizzas, 123 - Centro, São Paulo - SP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contato
