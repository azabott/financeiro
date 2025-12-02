import React from 'react';
import { SummaryStats } from '../types';
import { ArrowUpIcon, ArrowDownIcon, WalletIcon } from '@heroicons/react/24/outline';

interface SummaryCardsProps {
  stats: SummaryStats;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ stats }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Income Card */}
      <div className="bg-emerald-500 rounded-2xl p-6 shadow-lg shadow-emerald-200 text-white flex items-center justify-between relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase opacity-80 mb-2 tracking-wider">Entradas</p>
          <h3 className="text-3xl font-bold">
            {formatCurrency(stats.totalIncome)}
          </h3>
        </div>
        <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center relative z-10 bg-white/10">
          <ArrowUpIcon className="w-6 h-6 text-white" />
        </div>
        {/* Decorative circle */}
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white opacity-10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
      </div>

      {/* Expense Card */}
      <div className="bg-rose-500 rounded-2xl p-6 shadow-lg shadow-rose-200 text-white flex items-center justify-between relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase opacity-80 mb-2 tracking-wider">Saídas</p>
          <h3 className="text-3xl font-bold">
            {formatCurrency(stats.totalExpense)}
          </h3>
        </div>
        <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center relative z-10 bg-white/10">
          <ArrowDownIcon className="w-6 h-6 text-white" />
        </div>
         {/* Decorative circle */}
         <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white opacity-10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
      </div>

      {/* Balance Card */}
      <div className="bg-blue-600 rounded-2xl p-6 shadow-lg shadow-blue-200 text-white flex items-center justify-between relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase opacity-80 mb-2 tracking-wider">Saldo Atual</p>
          <h3 className="text-3xl font-bold">
            {formatCurrency(stats.balance)}
          </h3>
        </div>
        <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center relative z-10 bg-white/10">
          <WalletIcon className="w-6 h-6 text-white" />
        </div>
         {/* Decorative circle */}
         <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white opacity-10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
      </div>
    </div>
  );
};

export default SummaryCards;