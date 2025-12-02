import React, { useState } from 'react';
import { Star, MapPin, Clock, Phone, Globe, Share2, MoreHorizontal, AlertCircle, Navigation, Bookmark, Utensils, Bike, ShoppingBag, ChevronDown, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BeforeAfter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'before' | 'after'>('after');
  const [activeGoogleTab, setActiveGoogleTab] = useState<string>('Visão geral');

  const tabs = ['Visão geral', 'Cardápio', 'Avaliações', 'Fotos', 'Sobre'];

  // Dados Mockados para interação - Imagens Atualizadas e Estáveis
  const menuItems = [
    { name: "Risoto de Funghi", desc: "Arroz arbóreo, mix de cogumelos frescos e azeite trufado.", price: "R$ 68,00", img: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&q=80&w=400" },
    { name: "Burrata ao Pesto", desc: "Burrata cremosa, tomates confitados e pesto genovês.", price: "R$ 52,00", img: "https://images.unsplash.com/photo-1608039858788-667850f129f6?auto=format&fit=crop&q=80&w=400" },
    { name: "Pappardelle Rústico", desc: "Massa artesanal ao molho bolonhesa cozido por 12h.", price: "R$ 59,00", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400" },
    { name: "Tiramisu Clássico", desc: "Receita italiana tradicional com mascarpone e cacau.", price: "R$ 28,00", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400" }
  ];

  const reviewsList = [
    { name: "Fernanda Lima", stars: 5, date: "há 2 dias", text: "Simplesmente incrível! A atualização do perfil facilitou muito para achar o local. O atendimento foi impecável.", response: "Obrigado, Fernanda! Ficamos felizes que sua experiência foi ótima. Volte sempre!" },
    { name: "Ricardo Souza", stars: 5, date: "há 1 semana", text: "Ambiente super agradável e comida de primeira. Recomendo o Risoto!", response: null },
    { name: "Beatriz M.", stars: 4, date: "há 3 semanas", text: "Muito bom, mas precisa reservar antes porque lota rápido (o que é um bom sinal).", response: "Olá Beatriz, obrigado pelo feedback! Realmente a procura aumentou muito. Recomendamos reservar pelo botão aqui no Google :)" }
  ];

  // Imagens da Galeria Atualizadas e Estáveis
  const photoGrid = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", // Ambiente Principal
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400", // Comida 1
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=400", // Comida 2
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400", // Drink
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400", // Chef
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=400", // Sobremesa
  ];

  return (
    <section className="py-24 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-${activeTab === 'after' ? 'blue' : 'red'}-500/10 rounded-full blur-[120px] transition-colors duration-1000`}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            A transformação é <span className="text-zinc-500">interativa.</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8">
            Clique nas abas do celular abaixo e veja como um perfil <strong className="text-white">RankUP</strong> funciona na prática.
          </p>

          {/* Toggle Control */}
          <div className="inline-flex bg-zinc-900 p-1.5 rounded-full border border-zinc-800 relative shadow-lg">
            <div 
              className={`absolute top-1.5 bottom-1.5 w-[140px] rounded-full bg-zinc-700 transition-all duration-300 ${activeTab === 'before' ? 'left-1.5' : 'left-[148px] bg-white'}`}
            ></div>
            <button 
              onClick={() => { setActiveTab('before'); setActiveGoogleTab('Visão geral'); }}
              className={`relative z-10 w-[140px] py-2.5 rounded-full text-sm font-bold transition-colors duration-300 ${activeTab === 'before' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              Antes (Invisível)
            </button>
            <button 
              onClick={() => setActiveTab('after')}
              className={`relative z-10 w-[140px] py-2.5 rounded-full text-sm font-bold transition-colors duration-300 ${activeTab === 'after' ? 'text-black' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              Depois (RankUP)
            </button>
          </div>
        </div>

        {/* Phone Simulation Container */}
        <div className="max-w-[375px] mx-auto">
          <motion.div 
            layout
            className="bg-white text-black rounded-[3rem] overflow-hidden border-[8px] border-zinc-800 shadow-2xl relative"
            style={{ aspectRatio: '9/19.5' }}
          >
            {/* Status Bar Fake */}
            <div className="bg-transparent absolute top-0 left-0 w-full h-8 z-30 flex justify-between items-center px-6 pt-2">
                <span className="text-[10px] font-bold text-white drop-shadow-md">19:42</span>
                <div className="flex gap-1">
                    <div className="w-3 h-3 bg-white rounded-full opacity-80 shadow-sm"></div>
                    <div className="w-3 h-3 bg-white rounded-full opacity-80 shadow-sm"></div>
                </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full overflow-y-auto no-scrollbar pb-10 bg-white relative flex flex-col"
              >
                
                {/* --- HERO IMAGE AREA --- */}
                <div className="relative h-56 w-full bg-gray-200 shrink-0">
                  {activeTab === 'after' ? (
                    <>
                      <img 
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" 
                        className="w-full h-full object-cover" 
                        alt="Ambiente do Restaurante"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
                      
                      {/* Photo Gallery Count Badge */}
                      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20">
                        158 fotos
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-200 text-gray-400">
                       <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-2">
                          <MapPin size={32} className="opacity-50" />
                       </div>
                       <span className="text-xs font-medium">Adicionar foto de capa</span>
                    </div>
                  )}
                  
                  {/* Top Overlay Icons */}
                  <div className="absolute top-4 left-4 w-9 h-9 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm z-20">
                    <span className="text-xl leading-none pb-1">←</span>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-3 z-20">
                    <div className="w-9 h-9 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                        <Share2 size={18} />
                    </div>
                    <div className="w-9 h-9 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                        <MoreHorizontal size={18} />
                    </div>
                  </div>
                </div>

                {/* --- CONTENT HEADER (Fixed for all tabs) --- */}
                <div className="-mt-4 relative z-10 bg-white rounded-t-3xl px-5 pt-6 pb-2 shrink-0">
                      {/* Drag Handle */}
                      <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4 absolute top-2 left-1/2 -translate-x-1/2"></div>

                      <h1 className="text-2xl font-sans font-bold text-gray-900 leading-tight mb-1">
                        {activeTab === 'after' ? 'Villa Gastronômica' : 'Restaurante Desconhecido'}
                      </h1>

                      {/* Rating & Category Row */}
                      <div className="flex items-center flex-wrap gap-1.5 mt-1 text-sm">
                        {activeTab === 'after' ? (
                          <>
                            <span className="font-bold text-gray-900">4.9</span>
                            <div className="flex gap-0.5">
                                {[1,2,3,4,5].map(i => (
                                  <Star key={i} size={14} fill="#fbc02d" className="text-[#fbc02d]" strokeWidth={0} />
                                ))}
                            </div>
                            <span className="text-gray-500">(2.4 mil)</span>
                            <span className="text-gray-400 text-xs">•</span>
                            <span className="text-gray-600">Restaurante Italiano</span>
                          </>
                        ) : (
                          <>
                            <span className="font-medium text-gray-500">Sem avaliações</span>
                            <span className="text-gray-400 text-xs">•</span>
                            <span className="text-gray-500">Restaurante</span>
                          </>
                        )}
                      </div>

                       {/* Service Options */}
                       {activeTab === 'after' && (
                           <div className="flex items-center gap-3 mt-3 text-xs text-gray-600 overflow-hidden text-ellipsis whitespace-nowrap">
                               <span className="flex items-center gap-1"><Utensils size={12} className="text-gray-400"/> Refeição no local</span>
                               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                               <span className="flex items-center gap-1"><ShoppingBag size={12} className="text-gray-400"/> Para viagem</span>
                               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                               <span className="flex items-center gap-1"><Bike size={12} className="text-gray-400"/> Entrega</span>
                           </div>
                       )}

                      {/* Status Row */}
                      <div className="mt-3 text-sm border-b border-gray-100 pb-4">
                         {activeTab === 'after' ? (
                             <p className="flex items-center gap-1">
                                <span className="text-[#188038] font-medium">Aberto agora</span>
                                <span className="text-gray-600">· Fecha às 23:00</span>
                             </p>
                         ) : (
                             <p className="text-[#d93025] font-medium">Faltam horários de funcionamento</p>
                         )}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3 mt-4 overflow-x-auto no-scrollbar pb-1">
                          {activeTab === 'after' ? (
                            <>
                              <button className="flex-none bg-[#1a73e8] text-white h-9 px-5 rounded-full text-sm font-medium shadow-sm flex items-center gap-2">
                                <Navigation size={16} fill="currentColor" /> Rotas
                              </button>
                              <button className="flex-none bg-white border border-gray-300 text-[#1a73e8] h-9 px-5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
                                <Bookmark size={16} /> Salvar
                              </button>
                              <button className="flex-none bg-white border border-gray-300 text-[#1a73e8] h-9 px-5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
                                <Phone size={16} /> Ligar
                              </button>
                            </>
                          ) : (
                            <button className="flex-1 bg-blue-50 text-blue-700 h-9 px-4 rounded-full text-xs font-bold whitespace-nowrap border border-blue-100">
                                Sugerir edição
                            </button>
                          )}
                      </div>
                </div>

                   {/* --- TABS NAVIGATION --- */}
                   {activeTab === 'after' && (
                     <div className="border-b border-gray-200 sticky top-0 bg-white z-20 flex overflow-x-auto no-scrollbar px-2 shadow-[0_2px_4px_rgba(0,0,0,0.02)] shrink-0">
                        {tabs.map((tab) => (
                           <button 
                              key={tab} 
                              onClick={() => setActiveGoogleTab(tab)}
                              className={`px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer border-b-[3px] transition-colors ${activeGoogleTab === tab ? 'border-[#1a73e8] text-[#1a73e8]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                           >
                              {tab}
                           </button>
                        ))}
                     </div>
                   )}

                   {/* --- DYNAMIC CONTENT AREA --- */}
                   <div className="bg-white min-h-[300px]">
                      {activeTab === 'before' ? (
                         // BEFORE CONTENT (Static)
                         <div className="px-5 py-6 space-y-6">
                            <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 flex gap-3">
                                 <AlertCircle size={20} className="text-orange-600 shrink-0" />
                                 <div>
                                     <p className="text-sm font-bold text-orange-800 mb-1">Reivindicar esta empresa</p>
                                     <p className="text-xs text-orange-700">Gerencie a ficha gratuitamente para responder avaliações e atualizar informações.</p>
                                 </div>
                            </div>
                             <div className="flex items-start gap-4 opacity-50">
                                <MapPin size={22} className="text-gray-400 shrink-0" />
                                <div className="border-b border-gray-100 pb-4 w-full"><p className="text-sm text-gray-400">Endereço não confirmado</p></div>
                             </div>
                             <div className="flex items-start gap-4 opacity-50">
                                <Clock size={22} className="text-gray-400 shrink-0" />
                                <div className="border-b border-gray-100 pb-4 w-full"><p className="text-sm text-gray-400">Adicionar horários</p></div>
                             </div>
                         </div>
                      ) : (
                         // AFTER CONTENT (Interactive Tabs)
                         <div className="pb-8">
                            
                            {/* TAB: VISÃO GERAL */}
                            {activeGoogleTab === 'Visão geral' && (
                               <div className="px-5 py-6 space-y-6 fade-in">
                                   <div className="flex items-start gap-4">
                                      <MapPin size={22} className="text-[#1a73e8] shrink-0 mt-0.5" />
                                      <div className="border-b border-gray-100 pb-4 w-full">
                                          <p className="text-sm text-gray-700">Av. Visconde de Souza Franco, 1500 - Reduto, Belém - PA</p>
                                      </div>
                                   </div>
                                   <div className="flex items-start gap-4">
                                      <Clock size={22} className="text-[#1a73e8] shrink-0 mt-0.5" />
                                      <div className="border-b border-gray-100 pb-4 w-full flex justify-between items-center">
                                          <div className="flex items-center gap-2">
                                              <span className="text-sm text-gray-700 font-medium">Aberto agora: 11:00 - 23:00</span>
                                              <ChevronDown size={14} className="text-gray-400" />
                                          </div>
                                      </div>
                                   </div>
                                   <div className="flex items-start gap-4">
                                      <Globe size={22} className="text-[#1a73e8] shrink-0 mt-0.5" />
                                      <div className="border-b border-gray-100 pb-4 w-full">
                                          <span className="text-sm text-gray-700">villagastronomica.com.br</span>
                                      </div>
                                   </div>

                                   {/* Popular Times */}
                                   <div className="pt-2 border-b border-gray-100 pb-6">
                                       <h4 className="font-bold text-gray-900 mb-4 text-sm">Horários de pico</h4>
                                       <div className="flex items-end gap-1.5 h-24 mt-2">
                                           {[20, 35, 45, 30, 60, 85, 95, 80, 50, 40, 30, 20].map((height, i) => (
                                               <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                                                   <div 
                                                     className={`w-full rounded-t-sm transition-all duration-500 ${i === 6 ? 'bg-[#1a73e8]' : 'bg-[#8ab4f8]'}`} 
                                                     style={{ height: `${height}%` }}
                                                   ></div>
                                               </div>
                                           ))}
                                       </div>
                                       <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-medium px-1">
                                           <span>12h</span>
                                           <span>18h</span>
                                           <span>21h</span>
                                       </div>
                                       <div className="mt-3 text-xs text-gray-600 flex items-center gap-2 bg-blue-50 p-2 rounded-lg">
                                           <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                           Ao vivo: Muito movimentado
                                       </div>
                                   </div>
                               </div>
                            )}

                            {/* TAB: CARDÁPIO */}
                            {activeGoogleTab === 'Cardápio' && (
                                <div className="px-5 py-6 space-y-6 fade-in">
                                    <div className="flex justify-between items-center mb-4">
                                      <h3 className="font-bold text-lg text-gray-900">Destaques</h3>
                                      <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">Atualizado ontem</span>
                                    </div>
                                    <div className="space-y-4">
                                        {menuItems.map((item, i) => (
                                          <div key={i} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0">
                                              <div className="flex-1">
                                                  <h4 className="font-bold text-gray-900 text-sm mb-1">{item.name}</h4>
                                                  <p className="text-xs text-gray-500 line-clamp-2 mb-2">{item.desc}</p>
                                                  <span className="text-sm font-medium text-gray-900">{item.price}</span>
                                              </div>
                                              <img src={item.img} alt={item.name} className="w-20 h-20 rounded-xl object-cover bg-gray-100" />
                                          </div>
                                        ))}
                                    </div>
                                    <div className="text-center pt-2">
                                        <button className="text-[#1a73e8] text-sm font-medium border border-[#1a73e8] rounded-full px-6 py-2 hover:bg-blue-50">
                                          Ver menu completo
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* TAB: AVALIAÇÕES */}
                            {activeGoogleTab === 'Avaliações' && (
                                <div className="px-5 py-6 space-y-6 fade-in">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="flex flex-col items-center">
                                            <span className="text-4xl font-bold text-gray-900">4.9</span>
                                            <div className="flex text-[#fbc02d] text-xs">★★★★★</div>
                                            <span className="text-[10px] text-gray-500">2.410 avaliações</span>
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            {[95, 10, 2, 0, 1].map((width, i) => (
                                                <div key={i} className="flex items-center gap-2 text-[10px] text-gray-500">
                                                    <span>{5-i}</span>
                                                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                        <div className="h-full bg-[#fbc02d] rounded-full" style={{ width: `${width}%` }}></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-6">
                                        {reviewsList.map((review, i) => (
                                            <div key={i} className="border-b border-gray-100 pb-6 last:border-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center text-xs font-bold">
                                                        {review.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900">{review.name}</p>
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex text-[#fbc02d] text-[10px]">
                                                                {[...Array(5)].map((_, r) => (
                                                                    <span key={r} className={r < review.stars ? "" : "text-gray-300"}>★</span>
                                                                ))}
                                                            </div>
                                                            <span className="text-[10px] text-gray-400">{review.date}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-700 leading-relaxed mb-3">{review.text}</p>
                                                
                                                {/* Owner Response (RankUP feature) */}
                                                {review.response && (
                                                    <div className="bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500 ml-2">
                                                        <p className="text-[10px] font-bold text-gray-900 mb-1">Resposta do proprietário</p>
                                                        <p className="text-xs text-gray-600 leading-relaxed">{review.response}</p>
                                                    </div>
                                                )}
                                                
                                                <div className="flex gap-4 mt-3">
                                                    <button className="flex items-center gap-1 text-gray-500 text-xs hover:text-gray-900 transition-colors">
                                                        <ThumbsUp size={12} /> Útil
                                                    </button>
                                                    <button className="flex items-center gap-1 text-gray-500 text-xs hover:text-gray-900 transition-colors">
                                                        <Share2 size={12} /> Compartilhar
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* TAB: FOTOS */}
                            {activeGoogleTab === 'Fotos' && (
                                <div className="fade-in">
                                    <div className="px-5 py-3 sticky top-[48px] bg-white z-10 flex gap-2 overflow-x-auto no-scrollbar">
                                        {['Tudo', 'Ambiente', 'Pratos', 'Vídeos', '360°'].map((filter, i) => (
                                            <span key={filter} className={`px-3 py-1.5 rounded-full text-xs border whitespace-nowrap ${i === 0 ? 'bg-black text-white border-black' : 'border-gray-300 text-gray-600'}`}>
                                                {filter}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 gap-1 px-1">
                                        {photoGrid.map((src, i) => (
                                            <div 
                                                key={i} 
                                                className={`relative bg-gray-100 overflow-hidden ${i === 0 ? 'col-span-2 aspect-video' : 'aspect-square'}`}
                                            >
                                                <img src={src} alt="Foto do local" className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* TAB: SOBRE */}
                            {activeGoogleTab === 'Sobre' && (
                                <div className="px-5 py-6 text-center text-gray-500 text-sm">
                                    <p>Conteúdo adicional sobre a empresa, como história, diferenciais e comodidades.</p>
                                </div>
                            )}

                         </div>
                      )}
                   </div>

              </motion.div>
            </AnimatePresence>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};