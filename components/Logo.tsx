import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-8" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="10" fill="white"/>
        <path d="M10 22L16 16L20 20L26 10" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M26 10H21" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M26 10V15" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div className="flex flex-col justify-center -space-y-1">
        <span className="font-bold text-lg leading-none text-white tracking-tight">
          RankUP
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">
          Brasil
        </span>
      </div>
    </div>
  );
};