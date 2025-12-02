import React from 'react';
import { MapPin, Search, ImageIcon, Layout, BarChart, Award, ShieldCheck, Globe } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "SEO Local Avançado",
    description: "Configuração estratégica de palavras-chave para dominar as buscas na sua região.",
    icon: Search
  },
  {
    title: "Geolocalização Precisa",
    description: "Correção de pino no mapa e expansão das áreas de atendimento.",
    icon: MapPin
  },
  {
    title: "Imagens com Metadados",
    description: "Fotos otimizadas tecnicamente para serem lidas pelos robôs do Google.",
    icon: ImageIcon
  },
  {
    title: "Categorização Inteligente",
    description: "Seleção das categorias primárias e secundárias que trazem o cliente certo.",
    icon: Layout
  },
  {
    title: "Dados e Analytics",
    description: "Integração com Search Console e configuração para rastreamento de resultados.",
    icon: BarChart
  },
  {
    title: "Autoridade de Marca",
    description: "Descrição profissional e estruturada com técnicas de copywriting.",
    icon: Award
  },
  {
    title: "Reputação Blindada",
    description: "Estratégias e scripts para conseguir mais avaliações 5 estrelas.",
    icon: ShieldCheck
  },
  {
    title: "Integração Total",
    description: "Conexão correta entre site, redes sociais e ficha do Google.",
    icon: Globe
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Tudo o que você precisa. <br/> <span className="text-zinc-500">Em um único serviço.</span></h2>
          <p className="text-zinc-400 text-xl max-w-2xl">
            Nossa atualização cobre cada detalhe técnico e visual do seu perfil.
            Não deixamos pontas soltas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 text-black group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};