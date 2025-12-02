import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, SummaryStats } from './types';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import TransactionCharts from './components/TransactionCharts';
import AIInsight from './components/AIInsight';
import { WalletIcon } from '@heroicons/react/24/solid';

const generateId = () => {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem('finanflow_transactions');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('finanflow_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...t, id: generateId() };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const stats: SummaryStats = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    });
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-50 pb-12 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <WalletIcon className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
                <h1 className="text-xl font-bold text-slate-800 leading-tight">FinanSmart</h1>
                <span className="text-[10px] uppercase font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full w-max tracking-wide">Personal Finance</span>
            </div>
          </div>
          <div className="hidden md:block text-sm text-slate-500 font-medium bg-slate-100 px-4 py-2 rounded-full">
             {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* AI Insight Section */}
        <AIInsight transactions={transactions} />

        {/* Top Stats */}
        <SummaryCards stats={stats} />

        {/* Charts */}
        <TransactionCharts transactions={transactions} />

        {/* Transaction Form (Full Width) */}
        <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <TransactionForm onAddTransaction={addTransaction} />
        </div>

        {/* Transaction List (Full Width) */}
        <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
             <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>

      </main>
    </div>
  );
};

export default App;