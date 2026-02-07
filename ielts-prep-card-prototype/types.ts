export type CardStatus = 'active' | 'warning' | 'loan';

export interface Transaction {
  id: string;
  type: 'credit' | 'debit' | 'recovery' | 'interest';
  amount: number;
  label: string;
  timestamp: number;
}

export interface RecoveryTask {
  id: string;
  title: string;
  subtitle: string;
  value: number; // ₹ value
  duration: string;
  isInterest?: boolean;
}

export interface PrepState {
  balance: number;
  status: CardStatus;
  history: Transaction[];
  activeTasks: RecoveryTask[];
}

export type TutorialStep = 
  | 'welcome' 
  | 'attend' 
  | 'miss' 
  | 'loan_active' 
  | 'interest_intro'
  | 'recover_task'
  | 'payment_sim' 
  | 'complete';
