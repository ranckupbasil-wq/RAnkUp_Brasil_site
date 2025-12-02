import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { MarketReality } from './components/MarketReality';
import { Features } from './components/Features';
import { Philosophy } from './components/Philosophy';
import { Process } from './components/Process';
import { BeforeAfter } from './components/BeforeAfter';
import { TargetAudience } from './components/TargetAudience';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <Stats />
      <MarketReality />
      <BeforeAfter />
      <TargetAudience />
      <Features />
      <Philosophy />
      <Process />
      <Testimonials />
      <Pricing />
      <FAQ />
      
      {/* Final Call to Action Section - Grand Finale */}
      <div id="contact" className="py-32 bg-black text-center border-t border-zinc-900 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-blue-900/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-zinc-900/50 backdrop-blur-2xl border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden group">
             {/* Subtle Shine Effect */}
             <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

             <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
               Pronto para dominar <br/> sua região?
             </h2>
             <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
               Não deixe dinheiro na mesa. Dê o primeiro passo para o topo do Google com uma otimização definitiva e profissional.
             </p>
             
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="https://wa.me/5591980204528?text=Ol%C3%A1%2C%20quero%20colocar%20minha%20empresa%20no%20topo%20do%20Google." 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
                >
                  <MessageCircle className="w-6 h-6" />
                  Falar com Especialista
                </a>
             </div>
             
             <p className="mt-8 text-zinc-600 text-sm">
                Resposta rápida no WhatsApp • Atendemos todo o Brasil
             </p>
          </div>
        </div>
      </div>
      
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default App;