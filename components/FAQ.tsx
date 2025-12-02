import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "Preciso pagar alguma mensalidade?",
    answer: "Não. Diferente de agências tradicionais, nosso modelo é de pagamento único (One-shot). Nós estruturamos sua máquina de vendas no Google e entregamos a 'chave' para você."
  },
  {
    question: "Como vocês acessam meu perfil? É seguro?",
    answer: "Totalmente seguro. Não pedimos sua senha. O acesso é feito via 'Convite de Gerente' através da plataforma oficial do Google, garantindo que você mantenha a propriedade total da conta."
  },
  {
    question: "Em quanto tempo vejo resultados?",
    answer: "A otimização técnica é entregue em até 7 dias úteis. A indexação completa pelo Google pode levar de 2 a 4 semanas, mas nossos clientes costumam notar aumento na procura logo nos primeiros dias após a atualização."
  },
  {
    question: "Serve para qualquer tipo de empresa?",
    answer: "Sim, para qualquer negócio que tenha (ou possa ter) um endereço físico ou área de atendimento local. De consultórios e escritórios a lojas, oficinas e delivery."
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black border-t border-zinc-900">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">Dúvidas Frequentes</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-zinc-800 rounded-2xl bg-zinc-900/30 overflow-hidden hover:border-zinc-700 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-medium text-zinc-200">{faq.question}</span>
                <span className="text-zinc-500">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};