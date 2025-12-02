import React from 'react';
import { Check, ShieldCheck, Zap } from 'lucide-react';
import { Button } from './Button';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-zinc-800 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Investimento Único.</h2>
          <p className="text-xl text-zinc-400">
            Sem pegadinhas. Sem custos ocultos. Você paga uma vez, nós resolvemos tudo.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl relative group hover:border-zinc-700 transition-colors duration-500">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg shadow-green-500/30 flex items-center gap-2">
            <Zap size={14} fill="currentColor" />
            Oferta Limitada
          </div>
          
          <div className="text-center mb-10 mt-2">
            <span className="text-zinc-500 text-sm font-medium uppercase tracking-wider mb-2 block">Pacote Definitivo RankUP</span>
            <div className="flex justify-center items-baseline gap-1">
              <span className="text-2xl text-zinc-400 font-medium">R$</span>
              <span className="text-7xl font-bold text-white tracking-tighter">200</span>
            </div>
            <p className="text-zinc-500 mt-4 text-sm">Pagamento único • Acesso vitalício</p>
          </div>

          <div className="space-y-4 mb-10">
            {[
              "Auditoria completa do perfil",
              "Otimização de SEO Local",
              "Edição e metadados de fotos",
              "Correção de endereço e mapa",
              "Configuração de áreas atendidas",
              "Integração com site e redes",
              "Consultoria de reputação",
              "Entrega em até 7 dias úteis"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-zinc-300">
                <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Check size={12} className="text-white" />
                </div>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>

          <Button 
            fullWidth 
            href="https://wa.me/5591980204528?text=Ol%C3%A1%2C%20quero%20aproveitar%20o%20pre%C3%A7o%20de%20R%24%20200%20e%20otimizar%20minha%20empresa."
          >
            Garantir Minha Vaga
          </Button>
          
          <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center justify-center gap-3 opacity-80">
            <ShieldCheck className="text-green-500" size={20} />
            <p className="text-center text-zinc-400 text-xs font-medium">
              Garantia incondicional de 7 dias. <br/>
              Risco zero para você.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};