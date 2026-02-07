import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Check, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  amount: number;
  taskTitle: string;
  onComplete: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, amount, taskTitle, onComplete }) => {
  const [step, setStep] = useState<'processing' | 'success'>('processing');

  useEffect(() => {
    if (isOpen) {
      setStep('processing');
      // Simulate network delay
      const timer = setTimeout(() => {
        setStep('success');
        // Close after success
        const closeTimer = setTimeout(() => {
          onComplete();
        }, 1500);
        return () => clearTimeout(closeTimer);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ y: 100, scale: 0.95 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: 100, scale: 0.95 }}
          className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* UPI Header */}
          <div className="bg-[#1a1f2e] p-4 flex items-center justify-between border-b border-slate-800">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-300">PREP PAY</span>
                    <span className="text-[10px] text-slate-500 font-mono">SECURE RECOVERY</span>
                </div>
             </div>
             <div className="text-[10px] font-mono text-slate-600">UPI: prep@leap</div>
          </div>

          <div className="p-8 flex flex-col items-center text-center">
            
            {step === 'processing' ? (
                <div className="relative mb-6">
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
                    <Loader2 className="w-16 h-16 text-blue-500 animate-spin relative z-10" />
                </div>
            ) : (
                <div className="relative mb-6">
                    <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
                    <motion.div 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1 }} 
                        className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center relative z-10"
                    >
                        <Check className="w-8 h-8 text-slate-900 stroke-[3]" />
                    </motion.div>
                </div>
            )}

            <h3 className="text-2xl font-mono font-medium text-white mb-1">
                ₹{amount}.00
            </h3>
            
            <p className="text-sm text-slate-400 mb-6">
                {step === 'processing' ? 'Converting effort to balance...' : 'Repayment Successful!'}
            </p>

            <div className="w-full bg-slate-800/50 rounded-xl p-3 flex items-center gap-3 border border-slate-700/50">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500">
                    <ArrowUpRight className="w-5 h-5" />
                </div>
                <div className="text-left">
                    <div className="text-xs text-slate-500 uppercase tracking-wider">Payment For</div>
                    <div className="text-sm text-slate-200 truncate max-w-[200px]">{taskTitle}</div>
                </div>
            </div>

            <div className="mt-6 text-[10px] text-slate-600 font-mono">
                TXN ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal;
