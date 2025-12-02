import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      href="https://wa.me/5591980204528?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20otimiza%C3%A7%C3%A3o%20do%20Google%20Meu%20Neg%C3%B3cio."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-8 right-8 z-50 group"
    >
      <div className="absolute inset-0 bg-green-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-300 animate-pulse"></div>
      <div className="relative bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform group-hover:scale-110 flex items-center gap-2">
        <MessageCircle size={24} fill="white" className="text-white" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-sm font-medium">
          Falar no WhatsApp
        </span>
      </div>
    </motion.a>
  );
};