import React from 'react';
import { Megaphone, Magnet, TrendingUp, Activity, MousePointer2, SearchCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const MarketReality: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-red-500/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/5 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Onde você está investindo sua energia?
          </h2>
          <p className="text-xl text-zinc-400">
            A maioria das empresas luta por atenção em um oceano barulhento, <br className="hidden md:block"/>
            enquanto ignora o lugar onde a venda realmente acontece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-stretch">
          
          {/* Lado Social Media - O Ruído */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900/40 border border-zinc-800 p-8 md:p-10 rounded-3xl relative group hover:border-red-900/50 transition-colors"
          >
            <div className="absolute top-0 right-0 p-32 bg-red-500/10 rounded-full blur-[80px] group-hover:bg-red-500/20 transition-all"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 text-red-400">
                <Megaphone size={24} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Redes Sociais</h3>
              <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-6">Marketing de Interrupção</p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-zinc-400">
                  <Activity size={18} className="text-red-500/50 mt-1 shrink-0" />
                  <span>Você precisa criar conteúdo todo dia (Escravidão do algoritmo).</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-400">
                  <MousePointer2 size={18} className="text-red-500/50 mt-1 shrink-0" />
                  <span>Você interrompe o lazer das pessoas para tentar vender.</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-400">
                  <TrendingUp size={18} className="text-red-500/50 mt-1 shrink-0" />
                  <span>Foco em métricas de vaidade (Curtidas, Views) que não pagam contas.</span>
                </li>
              </ul>

              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-center">
                <p className="text-red-200 text-sm font-medium">"Você procura o cliente"</p>
              </div>
            </div>
          </motion.div>

          {/* Lado Google - A Oportunidade */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900 border border-zinc-700 p-8 md:p-10 rounded-3xl relative shadow-2xl shadow-blue-900/10 transform md:-translate-y-4"
          >
            <div className="absolute top-0 right-0 p-32 bg-blue-500/10 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6 text-white shadow-lg shadow-blue-500/30">
                <Magnet size={24} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Google (Busca)</h3>
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-6">Marketing de Intenção</p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-white">
                  <SearchCheck size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>O cliente já decidiu comprar, só está escolhendo <strong>quem</strong>.</span>
                </li>
                <li className="flex items-start gap-3 text-white">
                  <Activity size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>Sem rotina de posts. Feito uma vez, funciona para sempre.</span>
                </li>
                <li className="flex items-start gap-3 text-white">
                  <TrendingUp size={18} className="text-blue-400 mt-1 shrink-0" />
                  <span>Foco em métricas reais: Ligações, Rotas e Vendas.</span>
                </li>
              </ul>

              <div className="bg-blue-600 rounded-lg p-4 text-center shadow-lg shadow-blue-500/20">
                <p className="text-white text-sm font-bold">"O cliente procura VOCÊ"</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};