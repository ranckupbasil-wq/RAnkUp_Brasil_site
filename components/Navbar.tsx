import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Button } from './Button';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Logo />
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-zinc-300 hover:text-white text-sm font-medium transition-colors">O que fazemos</a>
          <a href="#how-it-works" className="text-zinc-300 hover:text-white text-sm font-medium transition-colors">Como funciona</a>
          <a href="#pricing" className="text-zinc-300 hover:text-white text-sm font-medium transition-colors">Preço</a>
          <Button variant="secondary" href="#pricing">Contratar Agora</Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-zinc-900 border-b border-zinc-800 p-6 flex flex-col gap-4 md:hidden">
           <a href="#features" className="text-zinc-300 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>O que fazemos</a>
           <a href="#how-it-works" className="text-zinc-300 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>Como funciona</a>
           <a href="#pricing" className="text-zinc-300 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>Preço</a>
           <Button fullWidth href="#pricing" onClick={() => setMobileMenuOpen(false)}>Contratar Agora</Button>
        </div>
      )}
    </nav>
  );
};