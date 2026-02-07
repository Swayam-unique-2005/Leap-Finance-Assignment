import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, AlertTriangle } from 'lucide-react';
import { CardStatus } from '../types';

interface PrepCardProps {
  balance: number;
  status: CardStatus;
  userName: string;
}

const PrepCard: React.FC<PrepCardProps> = ({ balance, status, userName }) => {
  
  // Format currency: ₹ 250
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Math.abs(val));
  };

  const getCardStyle = () => {
    switch (status) {
      case 'loan':
        return 'from-rose-950 via-red-900 to-slate-900 border-red-500/30 shadow-[0_20px_50px_-12px_rgba(220,38,38,0.5)]';
      case 'warning':
        return 'from-amber-900 via-yellow-950 to-slate-900 border-amber-500/30 shadow-[0_20px_50px_-12px_rgba(245,158,11,0.3)]';
      case 'active':
      default:
        // Premium Slate/Emerald metallic look
        return 'from-slate-800 via-slate-900 to-black border-slate-700/50 shadow-[0_20px_50px_-12px_rgba(16,185,129,0.3)]';
    }
  };

  const getStatusColor = () => {
      if (status === 'loan') return 'text-red-400';
      if (status === 'warning') return 'text-amber-400';
      return 'text-emerald-400';
  };

  return (
    <div className="perspective-1000 w-full max-w-[420px] mx-auto group z-20">
      <motion.div
        layout
        initial={{ rotateY: 0, scale: 0.95 }}
        animate={{ 
          rotateY: 0, 
          scale: 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className={`
          relative w-full aspect-[1.586/1] rounded-2xl p-6 md:p-8
          bg-gradient-to-br ${getCardStyle()}
          border backdrop-blur-xl overflow-hidden
          flex flex-col justify-between text-white transition-all duration-500
        `}
      >
        {/* Realistic Texture Overlays */}
        {/* Noise */}
        <div className="absolute inset-0 opacity-[0.15] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none" />
        {/* Metallic Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50 pointer-events-none" />
        
        {/* Loan Pulse Effect (Behind content) */}
        {status === 'loan' && (
          <motion.div 
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/30 to-transparent skew-x-12 pointer-events-none"
          />
        )}

        {/* --- CARD CONTENT --- */}

        {/* TOP ROW: Bank Logo & Contactless */}
        <div className="flex justify-between items-start z-10 relative">
            <div className="flex flex-col">
                <span className="text-lg font-black tracking-tighter italic text-white/90">LEAP<span className="font-light text-white/60">FINANCE</span></span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">Premium Prep Card</span>
            </div>
            <Wifi className="w-8 h-8 text-white/60 rotate-90 drop-shadow-md" />
        </div>

        {/* MIDDLE ROW: Chip & Balance */}
        <div className="flex items-center justify-between z-10 relative mt-2">
            {/* Realistic EMV Chip */}
            <div className="w-12 h-10 rounded-md bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-600 shadow-inner border border-yellow-600/50 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 border-[0.5px] border-yellow-800/30 rounded-md m-[2px]" />
                <div className="w-full h-[1px] bg-yellow-800/30 absolute top-1/2 -translate-y-1/2" />
                <div className="h-full w-[1px] bg-yellow-800/30 absolute left-1/3" />
                <div className="h-full w-[1px] bg-yellow-800/30 absolute right-1/3" />
                <div className="w-6 h-6 rounded-full border border-yellow-800/20 absolute" />
            </div>

            {/* Prep Balance Display (The "Digital" Screen on the card) */}
            <div className="flex flex-col items-end">
                <span className={`text-[10px] font-bold uppercase tracking-widest mb-0.5 ${getStatusColor()}`}>
                    {status === 'loan' ? 'Loan Active' : 'Available Balance'}
                </span>
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={balance}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-3xl font-mono font-medium tracking-tighter drop-shadow-lg ${balance < 0 ? 'text-red-100' : 'text-white'}`}
                    >
                         {balance < 0 ? '-' : ''}{formatCurrency(balance)}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>

        {/* CARD NUMBER */}
        <div className="z-10 relative mt-auto mb-4">
             <div className="flex items-center gap-4 text-xl md:text-2xl font-mono text-white/90 tracking-widest drop-shadow-md" style={{fontFamily: '"OCR A Std", "Courier New", monospace'}}>
                <span>4921</span>
                <span>8290</span>
                <span>4421</span>
                <span>9932</span>
             </div>
             {status === 'loan' && (
                 <div className="absolute -right-2 top-0 flex items-center gap-1 text-[10px] font-bold text-red-300 bg-red-900/40 px-2 py-0.5 rounded border border-red-500/30">
                     <AlertTriangle className="w-3 h-3" />
                     <span>PAYMENT BLOCKED</span>
                 </div>
             )}
        </div>

        {/* BOTTOM ROW: Name, Date, Network */}
        <div className="flex justify-between items-end z-10 relative">
            
            {/* Name & Validity */}
            <div className="flex gap-8">
                <div>
                    <span className="block text-[8px] text-white/50 uppercase tracking-widest mb-0.5">Cardholder Name</span>
                    <span className="text-sm font-medium uppercase tracking-widest text-white/90 drop-shadow-md font-mono">
                        {userName}
                    </span>
                </div>
                <div>
                    <span className="block text-[8px] text-white/50 uppercase tracking-widest mb-0.5">Valid Thru</span>
                    <span className="text-sm font-medium tracking-widest text-white/90 drop-shadow-md font-mono">
                        12/28
                    </span>
                </div>
            </div>

            {/* Network Logo (Simulated Mastercard/Visa hybrid) */}
            <div className="relative w-12 h-8">
                <div className="absolute right-3 w-8 h-8 rounded-full bg-red-500/80 mix-blend-hard-light shadow-lg" />
                <div className="absolute right-0 w-8 h-8 rounded-full bg-orange-400/80 mix-blend-hard-light shadow-lg" />
            </div>
        </div>

      </motion.div>
    </div>
  );
};

export default PrepCard;