import React from 'react';
import { CreditCard, FileText, Settings, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: CreditCard,
    title: "1. Contratação Segura",
    description: "Você realiza o pagamento único de R$ 200 via PIX ou Cartão. Ambiente 100% criptografado."
  },
  {
    icon: FileText,
    title: "2. Briefing Rápido",
    description: "Enviamos um formulário simples no seu WhatsApp para coletar os dados essenciais do negócio."
  },
  {
    icon: Settings,
    title: "3. Otimização Técnica",
    description: "Nossa equipe acessa seu perfil (como gerente) e aplica todas as correções de SEO e metadados."
  },
  {
    icon: CheckCircle2,
    title: "4. Entrega e Decolagem",
    description: "Em até 7 dias, te avisamos que está pronto. Você assume o controle e o Google começa a trabalhar."
  }
];

export const Process: React.FC = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Como funciona na prática?</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Processo transparente e sem burocracia. Do pagamento à entrega em 4 passos.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-zinc-700 to-transparent"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-start md:items-center relative ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Side */}
                <div className="flex-1 pl-16 md:pl-0 md:text-right md:pr-12 w-full">
                  <div className={index % 2 === 0 ? "md:text-left md:pl-12" : "md:text-right"}>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Icon Center */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-zinc-900 border border-zinc-700 z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <step.icon size={24} className="text-white" />
                </div>

                {/* Empty Side for Balance */}
                <div className="hidden md:block flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};