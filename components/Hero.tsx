import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { Search, MapPin, Star, Phone, Navigation } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-zinc-800/30 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob"></div>
        <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-zinc-700/20 rounded-full mix-blend-screen filter blur-[80px] opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-medium mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Otimização Definitiva Google Business
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-white">
            O Google trabalha. <br />
            <span className="text-zinc-500">Você lucra.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            O cliente procura no Google, é você quem aparece primeiro. 
            <span className="text-zinc-300 font-normal"> Sem mensalidades. Sem complicações.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button href="#pricing">Quero minha empresa no topo</Button>
            <a href="#how-it-works" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium flex items-center gap-2 group">
              Como funciona?
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </motion.div>

        {/* Realistic Maps Simulation - Mobile View */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mx-auto max-w-[320px] md:max-w-[380px] relative"
        >
           {/* Phone Frame */}
           <div className="relative bg-zinc-950 border-[6px] border-zinc-800 rounded-[3rem] shadow-2xl overflow-hidden aspect-[9/18]">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-zinc-800 rounded-b-xl z-30"></div>
              
              {/* Screen Content */}
              <div className="w-full h-full bg-zinc-900 flex flex-col relative">
                
                {/* Search Bar */}
                <div className="absolute top-8 left-4 right-4 z-20">
                   <div className="bg-white/90 backdrop-blur-md rounded-full px-4 py-3 shadow-lg flex items-center gap-3">
                      <Search size={16} className="text-zinc-500" />
                      <span className="text-zinc-600 text-sm font-medium">Melhor empresa perto de mim...</span>
                   </div>
                   {/* Filters */}
                   <div className="flex gap-2 mt-3 overflow-hidden">
                      <span className="bg-white/90 text-black text-[10px] px-3 py-1 rounded-full font-medium shadow-sm">Aberto agora</span>
                      <span className="bg-white/90 text-black text-[10px] px-3 py-1 rounded-full font-medium shadow-sm">Melhor avaliação</span>
                   </div>
                </div>

                {/* Map Background Simulation */}
                <div className="absolute inset-0 bg-[#242f3e] opacity-60">
                    {/* Abstract Roads */}
                    <div className="absolute top-0 left-1/3 w-4 h-full bg-[#384250] -skew-x-12"></div>
                    <div className="absolute top-1/3 left-0 w-full h-4 bg-[#384250] skew-y-12"></div>
                </div>

                {/* Pins */}
                <div className="absolute top-[30%] left-[20%] text-zinc-600 transform scale-75 opacity-50 blur-[1px]">
                   <MapPin size={32} fill="currentColor" />
                </div>
                <div className="absolute top-[25%] right-[20%] text-zinc-600 transform scale-75 opacity-50 blur-[1px]">
                   <MapPin size={32} fill="currentColor" />
                </div>

                {/* Main Pin (RankUP Client) */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                  className="absolute top-[40%] left-1/2 -translate-x-1/2 z-10"
                >
                    <div className="relative">
                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
                           <MapPin size={24} className="text-white" fill="white" />
                        </div>
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-black/30 rounded-full blur-sm"></div>
                    </div>
                </motion.div>

                {/* Bottom Sheet / Result Card */}
                <motion.div 
                   initial={{ y: "100%" }}
                   animate={{ y: 0 }}
                   transition={{ delay: 1.5, duration: 0.6, type: "spring" }}
                   className="absolute bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 rounded-t-3xl p-5 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-20"
                >
                   <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mb-4"></div>
                   
                   <div className="flex justify-between items-start mb-2">
                      <div>
                         <h3 className="font-bold text-lg text-black dark:text-white leading-tight">Sua Empresa Aqui</h3>
                         <div className="flex items-center gap-1 mt-1">
                            <span className="text-orange-500 font-bold text-sm">5.0</span>
                            <div className="flex">
                               {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="#f97316" className="text-orange-500" />)}
                            </div>
                            <span className="text-zinc-400 text-xs">(158)</span>
                         </div>
                      </div>
                      <div className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                         Top 1
                      </div>
                   </div>

                   <p className="text-zinc-500 text-xs mb-4">Serviço Premium • Aberto 24h • Belém, PA</p>

                   <div className="flex gap-3">
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded-full font-medium text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
                         <Navigation size={14} /> Rotas
                      </button>
                      <button className="flex-1 bg-white border border-zinc-200 text-black py-2 rounded-full font-medium text-sm flex items-center justify-center gap-2">
                         <Phone size={14} /> Ligar
                      </button>
                   </div>
                </motion.div>

              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};