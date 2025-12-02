import React from 'react';
import { ShoppingBag, Stethoscope, Utensils, Wrench, Briefcase, Truck, Scissors, Home } from 'lucide-react';

const niches = [
  { icon: Stethoscope, name: "Saúde & Clínicas" },
  { icon: Utensils, name: "Restaurantes" },
  { icon: Wrench, name: "Oficinas & Auto" },
  { icon: ShoppingBag, name: "Lojas & Varejo" },
  { icon: Briefcase, name: "Advocacia & Escritórios" },
  { icon: Scissors, name: "Estética & Beleza" },
  { icon: Home, name: "Construção & Reformas" },
  { icon: Truck, name: "Delivery & Serviços" },
];

export const TargetAudience: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <p className="text-center text-zinc-500 text-sm uppercase tracking-widest mb-10 font-medium">
          Perfeito para o seu negócio
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {niches.map((niche, index) => (
            <div 
              key={index}
              className="group flex flex-col items-center justify-center p-4 rounded-xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800 transition-all duration-300 cursor-default"
            >
              <niche.icon size={24} className="mb-3 text-zinc-400 group-hover:text-white transition-colors" />
              <span className="text-xs text-zinc-400 text-center group-hover:text-white transition-colors font-medium">
                {niche.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};