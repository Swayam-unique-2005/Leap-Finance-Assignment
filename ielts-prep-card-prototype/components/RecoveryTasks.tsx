import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, Zap } from 'lucide-react';
import { RecoveryTask } from '../types';

interface RecoveryTasksProps {
  tasks: RecoveryTask[];
  onTaskSelect: (task: RecoveryTask) => void;
  isVisible: boolean;
  highlight: boolean;
}

const RecoveryTasks: React.FC<RecoveryTasksProps> = ({ tasks, onTaskSelect, isVisible, highlight }) => {
  if (!isVisible) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={`w-full max-w-[420px] mx-auto mt-6 bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden ${highlight ? 'ring-2 ring-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : ''}`}
    >
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/80 flex justify-between items-center">
        <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400 fill-amber-400/20" />
          Recovery Tasks
        </h3>
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
           Earn to Repay
        </span>
      </div>

      <div className="divide-y divide-slate-700/50">
        <AnimatePresence>
          {tasks.map((task) => (
            <motion.button
              key={task.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, height: 0 }}
              onClick={() => onTaskSelect(task)}
              className="w-full p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors group text-left"
            >
              <div className="flex items-start gap-3">
                <div className={`mt-1 p-1.5 rounded-full ${task.isInterest ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
                  {task.isInterest ? <Clock className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                      {task.title}
                    </span>
                    {task.isInterest && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-500/20 text-red-300 uppercase">
                        Interest
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{task.subtitle} • {task.duration}</p>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <span className="font-mono font-medium text-emerald-400 text-sm">
                  + ₹{task.value}
                </span>
                <span className="text-[10px] text-slate-600 uppercase tracking-wide group-hover:text-emerald-500/50 transition-colors">
                  Tap to Pay
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
        
        {tasks.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm italic">
                No active recovery tasks. <br/> Attend class to build savings.
            </div>
        )}
      </div>
    </motion.div>
  );
};

export default RecoveryTasks;
