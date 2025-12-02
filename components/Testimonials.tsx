import React from 'react';
import { Star } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  {
    name: "Carlos Mendes",
    role: "Proprietário de Oficina",
    text: "Eu nem sabia que meu endereço estava errado no mapa. A RankUP arrumou tudo e na mesma semana comecei a receber ligações de clientes novos.",
    rating: 5
  },
  {
    name: "Juliana Costa",
    role: "Clínica de Estética",
    text: "O visual do meu perfil mudou completamente. As fotos ficaram profissionais e a descrição passa muito mais confiança. Valeu cada centavo.",
    rating: 5
  },
  {
    name: "Roberto Almeida",
    role: "Advogado",
    text: "Direto ao ponto. Paguei, eles fizeram, me entregaram pronto. Sem enrolação de mensalidade. Recomendo muito.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16 text-white">
          Quem já está no topo
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-black border border-zinc-800 p-8 rounded-2xl hover:border-zinc-600 transition-colors duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, idx) => (
                  <Star key={idx} size={16} fill="white" className="text-white" />
                ))}
              </div>
              <p className="text-zinc-300 mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div>
                <p className="text-white font-semibold">{review.name}</p>
                <p className="text-zinc-500 text-sm">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};