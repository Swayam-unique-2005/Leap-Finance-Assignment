import React from 'react';
import { Transaction } from '../types';
import { ArrowUpRight, ArrowDownLeft, Clock, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="w-full max-w-[420px] mx-auto mt-8 px-2 pb-12">
      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <History className="w-3 h-3" /> Ledger History
      </h3>
      
      <div className="space-y-3 relative">
        <AnimatePresence initial={false}>
          {transactions.length === 0 ? (
            <div className="text-slate-700 text-center text-xs font-mono uppercase py-4 border border-dashed border-slate-800 rounded-lg">
                No transactions recorded
            </div>
          ) : (
            transactions.slice().reverse().map((tx) => (
              <motion.div
                key={tx.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-800/40 border border-slate-700/30 hover:bg-slate-800/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center border
                    ${tx.type === 'credit' || tx.type === 'recovery'
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' 
                        : tx.type === 'debit' 
                            ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
                            : 'bg-amber-500/10 border-amber-500/20 text-amber-500'}
                  `}>
                    {tx.type === 'debit' ? <ArrowDownLeft className="w-4 h-4" /> : 
                     tx.type === 'interest' ? <Clock className="w-4 h-4" /> :
                     <ArrowUpRight className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-300 uppercase tracking-wide">{tx.label}</p>
                    <p className="text-[10px] text-slate-500 font-mono">
                        {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </p>
                  </div>
                </div>
                <span className={`font-mono text-sm font-medium ${
                    tx.type === 'credit' || tx.type === 'recovery' ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {tx.type === 'credit' || tx.type === 'recovery' ? '+' : '-'}₹{tx.amount}
                </span>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TransactionList;
