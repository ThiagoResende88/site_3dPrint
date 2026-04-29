import { useState } from 'react';
import { Send } from 'lucide-react';

export function UploadSection() {
  const [formData, setFormData] = useState({
    name: '',
    objectType: '',
    primaryColor: '',
    secondaryColor: '',
    additionalInfo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappNumber = "5511993640426"; 
    
    const message = `*Novo Pedido de Orçamento/Impressão*%0A%0A` +
      `*Nome:* ${formData.name}%0A` +
      `*Tipo de Objeto:* ${formData.objectType || 'Não informado'}%0A` +
      `*Cor Primária:* ${formData.primaryColor || 'Não informada'}%0A` +
      `*Cor Secundária:* ${formData.secondaryColor || 'Não informada'}%0A` +
      `*Informações Adicionais:* ${formData.additionalInfo || 'Nenhuma'}`;
      
    // Redireciona para o WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">Solicite seu Orçamento</h2>
          <p className="text-gray-600">Preencha os dados abaixo. Você poderá enviar seu arquivo (STL, imagem ou referência) diretamente pelo WhatsApp.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="name" className="block text-gray-900 mb-2">Seu Nome</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors"
                placeholder="Ex: João Silva"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="objectType" className="block text-gray-900 mb-2">O que você gostaria de imprimir?</label>
              <input
                type="text"
                id="objectType"
                value={formData.objectType}
                onChange={(e) => setFormData({ ...formData, objectType: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors"
                placeholder="Ex: Dragão articulado, Peça de reposição, Action Figure..."
                required
              />
            </div>

            <div>
              <label htmlFor="primaryColor" className="block text-gray-900 mb-2">Cor Primária de Preferência</label>
              <input
                type="text"
                id="primaryColor"
                value={formData.primaryColor}
                onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors"
                placeholder="Ex: Azul Escuro"
              />
            </div>

            <div>
              <label htmlFor="secondaryColor" className="block text-gray-900 mb-2">Cor Secundária (Opcional)</label>
              <input
                type="text"
                id="secondaryColor"
                value={formData.secondaryColor}
                onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors"
                placeholder="Ex: Prata"
              />
            </div>
            
            <div className="md:col-span-2">
              <label htmlFor="additionalInfo" className="block text-gray-900 mb-2">Informações Adicionais</label>
              <textarea
                id="additionalInfo"
                value={formData.additionalInfo}
                onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-colors min-h-[120px] resize-y"
                placeholder="Detalhes sobre tamanho, acabamento, ou links de referência..."
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-600/40 font-medium text-lg"
          >
            <Send className="w-5 h-5" />
            Enviar para o WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
