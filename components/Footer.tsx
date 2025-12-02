import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-zinc-900 text-sm">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Logo />
          <p className="text-zinc-500">© {new Date().getFullYear()} RankUP Brasil. Todos os direitos reservados.</p>
        </div>
        
        <div className="flex gap-8 text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="mailto:contato@rankupbrasil.com.br" className="hover:text-white transition-colors">Contato</a>
        </div>
      </div>
    </footer>
  );
};