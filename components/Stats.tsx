import React from 'react';

export const Stats: React.FC = () => {
  return (
    <section className="border-y border-zinc-900 bg-black/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-zinc-900/50">
          <div>
            <p className="text-3xl md:text-4xl font-bold text-white mb-1">+450</p>
            <p className="text-xs uppercase tracking-widest text-zinc-500">Perfis Otimizados</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-white mb-1">98%</p>
            <p className="text-xs uppercase tracking-widest text-zinc-500">Aumento de Visitas</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-white mb-1">Top 3</p>
            <p className="text-xs uppercase tracking-widest text-zinc-500">Ranking Médio</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-white mb-1">7 Dias</p>
            <p className="text-xs uppercase tracking-widest text-zinc-500">Prazo de Entrega</p>
          </div>
        </div>
      </div>
    </section>
  );
};