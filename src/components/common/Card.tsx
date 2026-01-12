
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  headerAction?: React.ReactNode;
}

/**
 * Standardized High-Fidelity Card
 * Uses flexbox to ensure children (like ResponsiveContainers) can calculate height correctly.
 */
export const Card: React.FC<CardProps> = ({ children, title, subtitle, className = '', headerAction }) => (
  <div className={`flex flex-col bg-[#0f0f11] border border-zinc-800/60 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-zinc-700/80 ${className}`}>
    {(title || subtitle) && (
      <div className="flex-none px-6 py-5 border-b border-zinc-800/50 flex justify-between items-center bg-zinc-900/20">
        <div>
          {title && <h3 className="text-[13px] font-bold text-white uppercase tracking-[0.1em]">{title}</h3>}
          {subtitle && <p className="text-[11px] text-zinc-500 mt-0.5">{subtitle}</p>}
        </div>
        {headerAction && <div className="flex-none">{headerAction}</div>}
      </div>
    )}
    <div className="p-6 flex-1 flex flex-col min-h-0">
      {children}
    </div>
  </div>
);
