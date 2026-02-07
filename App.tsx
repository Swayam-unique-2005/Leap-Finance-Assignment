import React, { useState, useEffect } from 'react';
import PrepCard from './components/PrepCard';
import Controls from './components/Controls';
import TransactionList from './components/TransactionList';
import TutorialOverlay from './components/TutorialOverlay';
import RecoveryTasks from './components/RecoveryTasks';
import PaymentModal from './components/PaymentModal';
import { PrepState, Transaction, TutorialStep, RecoveryTask } from './types';
import { RefreshCcw } from 'lucide-react';

const INITIAL_TASKS: RecoveryTask[] = [
    { id: '1', title: 'Speaking Drill', subtitle: 'Describe a photo', value: 100, duration: '2 mins' },
    { id: '2', title: 'Grammar Fix', subtitle: 'Correct 5 sentences', value: 50, duration: '5 mins' },
];

const INTEREST_TASK: RecoveryTask = { 
    id: 'int-1', 
    title: 'Extra Essay Review', 
    subtitle: 'Penalty Task', 
    value: 100, 
    duration: '10 mins',
    isInterest: true
};

const App: React.FC = () => {
  // --- STATE ---
  const [prepState, setPrepState] = useState<PrepState>({
    balance: 250,
    status: 'active',
    history: [],
    activeTasks: INITIAL_TASKS
  });

  const [tutorialStep, setTutorialStep] = useState<TutorialStep>('welcome');
  const [isTutorialActive, setIsTutorialActive] = useState(true);
  
  // Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [pendingTask, setPendingTask] = useState<RecoveryTask | null>(null);

  // --- ACTIONS ---

  const addTransaction = (type: Transaction['type'], amount: number, label: string) => {
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      amount,
      label,
      timestamp: Date.now()
    };
    
    setPrepState(prev => {
        const newBalance = type === 'debit' || type === 'interest' ? prev.balance - amount : prev.balance + amount;
        
        let newStatus = prev.status;
        if (newBalance < 0) newStatus = 'loan';
        else if (newBalance < 200) newStatus = 'warning';
        else newStatus = 'active';

        return {
            ...prev,
            balance: newBalance,
            status: newStatus,
            history: [...prev.history, newTx]
        };
    });
  };

  // --- HANDLERS ---

  const handleAttend = () => {
    addTransaction('credit', 250, 'Class Attendance');
    if (isTutorialActive && tutorialStep === 'attend') {
        setTimeout(() => setTutorialStep('miss'), 1500);
    }
  };

  const handleMiss = () => {
    addTransaction('debit', 500, 'Missed Deadline');
    if (isTutorialActive && tutorialStep === 'miss') {
        // Force the scenario where they go negative for the tutorial
        setTimeout(() => setTutorialStep('loan_active'), 1000);
    }
  };

  const handleSimulateInterest = () => {
      // Add interest task
      setPrepState(prev => ({
          ...prev,
          activeTasks: [INTEREST_TASK, ...prev.activeTasks]
      }));
      // Visual feedback in history?
      addTransaction('interest', 0, 'Interest: +1 Task');
  };

  const handleTaskSelect = (task: RecoveryTask) => {
      setPendingTask(task);
      setPaymentModalOpen(true);
      if (isTutorialActive && tutorialStep === 'recover_task') {
          setTutorialStep('payment_sim');
      }
  };

  const handlePaymentComplete = () => {
      if (pendingTask) {
          addTransaction('recovery', pendingTask.value, `Task: ${pendingTask.title}`);
          // Remove task
          setPrepState(prev => ({
              ...prev,
              activeTasks: prev.activeTasks.filter(t => t.id !== pendingTask.id)
          }));
          setPendingTask(null);
          setPaymentModalOpen(false);

          if (isTutorialActive && tutorialStep === 'payment_sim') {
              setTutorialStep('complete');
          }
      }
  };

  // --- TUTORIAL FLOW ---

  const handleNextStep = () => {
      if (tutorialStep === 'welcome') setTutorialStep('attend');
      else if (tutorialStep === 'loan_active') {
          // Ensure negative
           if (prepState.balance >= 0) {
              setPrepState(prev => ({...prev, balance: -250, status: 'loan'}));
          }
          setTutorialStep('interest_intro');
      }
      else if (tutorialStep === 'interest_intro') {
          handleSimulateInterest();
          setTutorialStep('recover_task');
      }
      else if (tutorialStep === 'complete') {
          setIsTutorialActive(false);
      }
  };

  const skipTutorial = () => {
      setIsTutorialActive(false);
      setPrepState({
          balance: 250,
          status: 'active',
          history: [],
          activeTasks: INITIAL_TASKS
      });
  };

  const resetDemo = () => {
      setPrepState({
          balance: 250,
          status: 'active',
          history: [],
          activeTasks: INITIAL_TASKS
      });
      setTutorialStep('welcome');
      setIsTutorialActive(true);
  };

  // --- RENDER ---

  let highlightAction: 'attend' | 'miss' | null = null;
  let highlightTasks = false;

  if (isTutorialActive) {
      if (tutorialStep === 'attend') highlightAction = 'attend';
      if (tutorialStep === 'miss') highlightAction = 'miss';
      if (tutorialStep === 'recover_task') highlightTasks = true;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans text-slate-200">
      
      {/* Background Ambient Light */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-indigo-900/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-teal-900/20 blur-[150px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-lg relative z-10 flex flex-col items-center pb-20">
        
        {/* Header */}
        {!isTutorialActive && (
            <div className="w-full flex justify-between items-center mb-6 px-4">
                <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest border border-slate-800 px-2 py-1 rounded">Build v2.1 (Swayam)</span>
                <button onClick={resetDemo} className="flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors">
                    <RefreshCcw className="w-3 h-3" /> Replay Tour
                </button>
            </div>
        )}

        <PrepCard 
          balance={prepState.balance}
          status={prepState.status}
          userName="Swayam Pattnaik"
        />

        <Controls 
          onAttend={handleAttend}
          onMiss={handleMiss}
          status={prepState.status}
          disabled={isTutorialActive && highlightAction === null}
          highlightAction={highlightAction}
        />

        <RecoveryTasks 
            tasks={prepState.activeTasks}
            onTaskSelect={handleTaskSelect}
            isVisible={prepState.status === 'loan' || (isTutorialActive && tutorialStep === 'recover_task')}
            highlight={highlightTasks}
        />

        <TransactionList transactions={prepState.history} />

      </div>

      {/* Overlays */}
      {isTutorialActive && (
          <TutorialOverlay 
            step={tutorialStep}
            onNext={handleNextStep}
            onSkip={skipTutorial}
          />
      )}

      <PaymentModal 
         isOpen={paymentModalOpen}
         amount={pendingTask?.value || 0}
         taskTitle={pendingTask?.title || ''}
         onComplete={handlePaymentComplete}
      />

    </div>
  );
};

export default App;