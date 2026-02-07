import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TutorialStep } from '../types';
import { X, ChevronRight } from 'lucide-react';

interface TutorialOverlayProps {
  step: TutorialStep;
  onNext: () => void;
  onSkip: () => void;
}

const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ step, onNext, onSkip }) => {
  
  const content = {
    welcome: {
      title: "The Prep Card System",
      text: "This card tracks your learning engagement using a financial metaphor. Positive actions build 'Prep Savings'. Neglect creates 'Prep Loan'.",
      action: "Start Tour",
      position: "center"
    },
    attend: {
      title: "Building Wealth",
      text: "Attending classes earns you Prep Savings (₹). This is your safety net.",
      action: "Tap 'Attend Class'",
      position: "bottom"
    },
    miss: {
      title: "Financial Hit",
      text: "Missing a class carries a heavy penalty (-₹500). It depletes your savings instantly.",
      action: "Tap 'Miss Class'",
      position: "bottom"
    },
    loan_active: {
      title: "Loan Activated",
      text: "You are now in debt. Notice that you cannot simply 'Pay' it back. You must earn it.",
      action: "Next",
      position: "center"
    },
    interest_intro: {
      title: "Compound Interest",
      text: "In this system, interest is not money—it's EXTRA WORK. Each day you delay adds more recovery tasks.",
      action: "Simulate Interest",
      position: "center" // or highlight task list
    },
    recover_task: {
      title: "Recovery Labor",
      text: "To clear the debt, you must complete these specific mini-goals. This converts effort into currency.",
      action: "Tap a Task",
      position: "bottom_tasks"
    },
    payment_sim: {
      title: "UPI Simulation",
      text: "We simulate a payment flow to make the 'cost' of recovery feel real and tangible.",
      action: "Wait...",
      position: "hidden"
    },
    complete: {
      title: "Debt Cleared",
      text: "You've recovered! Keep your balance positive to avoid this stress in the future.",
      action: "Finish Prototype",
      position: "center"
    }
  };

  const currentContent = content[step];
  
  // Backdrop variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  // Tooltip position styles
  const getPositionStyles = () => {
     if (currentContent.position === 'center') {
         return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
     }
     if (currentContent.position === 'bottom_tasks') {
         return 'bottom-[40px] left-1/2 -translate-x-1/2';
     }
     if (currentContent.position === 'hidden') return 'hidden';
     
     // Default Bottom positioning (above buttons)
     return 'bottom-[180px] left-1/2 -translate-x-1/2';
  };

  return (
    <AnimatePresence>
      <motion.div 
        key="overlay"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="fixed inset-0 z-[100] pointer-events-none"
      >
        {/* Darken background slightly to focus attention */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

        {/* The Text Card */}
        {currentContent.position !== 'hidden' && (
            <motion.div
                layoutId="tutorial-card"
                className={`absolute ${getPositionStyles()} w-[90%] max-w-sm pointer-events-auto`}
            >
                <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-2xl relative overflow-hidden ring-1 ring-white/10">
                    {/* Decorative glow */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
                    
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-3">
                            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                                <span className="bg-white/10 text-white/70 w-5 h-5 rounded-full flex items-center justify-center text-[10px]">i</span>
                                {currentContent.title}
                            </h2>
                            <button onClick={onSkip} className="text-slate-500 hover:text-white transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        
                        <p className="text-slate-300 leading-relaxed text-sm mb-6 border-l-2 border-indigo-500 pl-3">
                            {currentContent.text}
                        </p>

                        {/* Button is mostly for steps that don't require external interaction */}
                        {(step === 'welcome' || step === 'loan_active' || step === 'interest_intro' || step === 'complete') ? (
                            <button 
                                onClick={onNext}
                                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                                {currentContent.action} <ChevronRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <div className="flex items-center justify-center gap-2 text-xs text-indigo-300 animate-pulse font-mono uppercase tracking-widest bg-indigo-500/10 py-2 rounded border border-indigo-500/30">
                                <span>Action Required</span>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        )}

      </motion.div>
    </AnimatePresence>
  );
};

export default TutorialOverlay;
