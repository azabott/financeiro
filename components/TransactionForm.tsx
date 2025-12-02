import React, { useState } from 'react';
import { Transaction, TransactionType, CATEGORIES } from '../types';
import { PlusCircleIcon, ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

interface TransactionFormProps {
  onAddTransaction: (t: Omit<Transaction, 'id'>) => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || parseFloat(amount) <= 0) return;

    onAddTransaction({
      description,
      amount: parseFloat(amount),
      type,
      category,
      date,
    });

    // Reset form
    setDescription('');
    setAmount('');
    // Keep last type or reset? Let's keep type for convenience or reset to expense.
    // setType('expense'); 
    setCategory(CATEGORIES[0]);
    setDate(new Date().toISOString().split('T')[0]);
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6 text-blue-600">
          <PlusCircleIcon className="w-6 h-6" />
          <h3 className="text-lg font-bold text-slate-800">Adicionar Nova Transação</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        
        {/* Type Toggle */}
        <div className="w-full lg:w-48 flex-shrink-0">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">TIPO</label>
            <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-lg">
                <button
                    type="button"
                    onClick={() => setType('income')}
                    className={`flex items-center justify-center gap-1 py-2 rounded-md text-sm font-semibold transition-all ${
                        type === 'income' 
                        ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                >
                    <ArrowUpIcon className="w-4 h-4" />
                    Entrada
                </button>
                <button
                    type="button"
                    onClick={() => setType('expense')}
                    className={`flex items-center justify-center gap-1 py-2 rounded-md text-sm font-semibold transition-all ${
                        type === 'expense' 
                        ? 'bg-rose-100 text-rose-700 shadow-sm' 
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                >
                    <ArrowDownIcon className="w-4 h-4" />
                    Saída
                </button>
            </div>
        </div>

        {/* Description */}
        <div className="flex-grow w-full">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">DESCRIÇÃO</label>
          <input
            type="text"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Supermercado"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Amount */}
        <div className="w-full lg:w-40 flex-shrink-0">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">VALOR (R$)</label>
          <input
            type="number"
            required
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Category */}
        <div className="w-full lg:w-48 flex-shrink-0">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">CATEGORIA</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
          >
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="w-full lg:w-40 flex-shrink-0">
           <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">DATA</label>
           <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
           />
        </div>

        {/* Submit Button */}
        <div className="w-full lg:w-auto flex-shrink-0">
             <button
            type="submit"
            className="w-full h-[42px] flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded-lg transition-colors shadow-md shadow-blue-200"
          >
            Adicionar
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;