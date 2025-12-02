import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  fullWidth = false, 
  variant = 'primary',
  href
}) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-white text-black hover:bg-gray-200",
    secondary: "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800",
  };

  const content = (
    <>
      {children}
      <ArrowRight size={16} />
    </>
  );

  const className = `${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''}`;

  if (href) {
    return <a href={href} className={className}>{content}</a>;
  }

  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  );
};