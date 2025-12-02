import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PerformanceChart } from './PerformanceChart';

export const Philosophy: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-16">
          
          <div className="lg:w-1/2 sticky top-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
              Pare de alugar <br /> 
              <span className="text-zinc-500">sua visibilidade.</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              O mercado está cheio de agências que cobram mensalidades eternas para fazer o básico. 
              Nós acreditamos na <strong>eficiência definitiva</strong>. 
            </p>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Arrumamos a casa, deixamos tudo perfeito tecnicamente e entregamos o controle para você. 
              Sem contratos de fidelidade, sem taxas escondidas.
            </p>
            
            <div className="mt-10 p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Comparativo de Modelo
                </h4>
                
                <div className="grid grid-cols-3 gap-4 text-sm border-b border-zinc-800 pb-4 mb-4 text-zinc-500 font-medium">
                  <div>Recurso</div>
                  <div className="text-center">Agências</div>
                  <div className="text-center text-white">RankUP</div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 items-center">
                    <div className="text-zinc-400">Custo</div>
                    <div className="text-center text-red-400">Mensal</div>
                    <div className="text-center text-green-400 font-bold">Único</div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 items-center">
                    <div className="text-zinc-400">Propriedade</div>
                    <div className="text-center text-zinc-500">Eles controlam</div>
                    <div className="text-center text-white">100% Sua</div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 items-center">
                    <div className="text-zinc-400">Foco</div>
                    <div className="text-center text-zinc-500">Manutenção</div>
                    <div className="text-center text-white">Performance</div>
                  </div>
                </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full mt-8 lg:mt-0">
            <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-zinc-700 to-zinc-900 rounded-2xl blur opacity-30"></div>
                <div className="relative bg-black rounded-2xl border border-zinc-800 p-8 shadow-2xl">
                    <div className="flex justify-between items-end mb-8 border-b border-zinc-900 pb-6">
                        <div>
                            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Impacto Real</p>
                            <h3 className="text-2xl font-bold text-white">Crescimento Orgânico</h3>
                        </div>
                        <div className="text-right">
                             <div className="inline-flex items-center gap-1 text-green-400 font-bold text-2xl">
                                <span>+320%</span>
                                <ArrowRight className="rotate-[-45deg]" size={20} />
                             </div>
                             <p className="text-zinc-600 text-xs">Média de novos clientes</p>
                        </div>
                    </div>
                    
                    <p className="text-zinc-400 mb-8 text-sm leading-relaxed">
                        Ao estruturar corretamente os dados do seu negócio (Schema, Metadados e Categorias), criamos uma base sólida de SEO Local. 
                        Diferente de anúncios pagos que param quando você para de pagar, 
                        o que fazemos gera valor acumulativo ao longo do tempo.
                    </p>

                    <PerformanceChart />
                    
                    <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-wrap gap-4">
                       <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <Check size={14} className="text-white" /> Autoridade de Marca
                       </div>
                       <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <Check size={14} className="text-white" /> Rankeamento no Maps
                       </div>
                       <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <Check size={14} className="text-white" /> Indexação Rápida
                       </div>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};