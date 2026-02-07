import React from 'react';
import { BookOpen, AlertCircle, TrendingUp } from 'lucide-react';
import { CardStatus } from '../types';

interface ControlsProps {
  onAttend: () => void;
  onMiss: () => void;
  status: CardStatus;
  disabled?: boolean;
  highlightAction?: 'attend' | 'miss' | null;
}

const Controls: React.FC<ControlsProps> = ({ 
  onAttend, 
  onMiss, 
  status,
  disabled = false,
  highlightAction 
}) => {
  
  const baseButtonClass = "relative overflow-hidden group flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 border backdrop-blur-sm";

  return (
    <div className="grid grid-cols-2 gap-4 w-full max-w-[420px] mx-auto mt-6 z-10">
      {/* Attend Class */}
      <button
        onClick={onAttend}
        disabled={disabled || (highlightAction && highlightAction !== 'attend')}
        className={`
          ${baseButtonClass}
          ${highlightAction === 'attend' 
            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] scale-105 z-20 ring-2 ring-emerald-400' 
            : 'bg-white/5 border-white/10 hover:bg-white/10 text-emerald-400 hover:border-emerald-500/50'}
          ${(disabled && highlightAction !== 'attend') ? 'opacity-30 grayscale cursor-not-allowed' : ''}
        `}
      >
        <div className="flex items-center gap-3 mb-1">
            <div className="p-2 rounded-full bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors">
            <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex flex-col items-start">
                <span className="text-xs font-bold uppercase tracking-wider">Attend Class</span>
                <span className="text-[10px] text-emerald-400/70 font-mono">+ ₹250.00</span>
            </div>
        </div>
      </button>

      {/* Miss Class */}
      <button
        onClick={onMiss}
        disabled={disabled || (highlightAction && highlightAction !== 'miss')}
        className={`
          ${baseButtonClass}
          ${highlightAction === 'miss' 
            ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.3)] scale-105 z-20 ring-2 ring-rose-400' 
            : 'bg-white/5 border-white/10 hover:bg-white/10 text-rose-400 hover:border-rose-500/50'}
          ${(disabled && highlightAction !== 'miss') ? 'opacity-30 grayscale cursor-not-allowed' : ''}
        `}
      >
        <div className="flex items-center gap-3 mb-1">
            <div className="p-2 rounded-full bg-rose-500/10 group-hover:bg-rose-500/20 transition-colors">
            <AlertCircle className="w-5 h-5" />
            </div>
            <div className="flex flex-col items-start">
                <span className="text-xs font-bold uppercase tracking-wider">Miss Class</span>
                <span className="text-[10px] text-rose-400/70 font-mono">- ₹500.00</span>
            </div>
        </div>
      </button>

      {/* Info Strip */}
      <div className="col-span-2 flex items-center justify-center gap-2 text-[10px] text-slate-500 font-mono uppercase tracking-widest mt-2">
        <TrendingUp className="w-3 h-3" />
        <span>Prep Rate: ₹250 / Class</span>
      </div>
    </div>
  );
};

export default Controls;
