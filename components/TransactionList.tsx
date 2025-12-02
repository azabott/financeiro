import React from 'react';
import { Transaction } from '../types';
import { TrashIcon, ArrowUpCircleIcon, ArrowDownCircleIcon } from '@heroicons/react/24/outline';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (transactions.length === 0) {
    return null; 
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-800">Histórico de Lançamentos</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
              <th className="p-4 font-semibold">Tipo</th>
              <th className="p-4 font-semibold">Descrição</th>
              <th className="p-4 font-semibold">Categoria</th>
              <th className="p-4 font-semibold">Data</th>
              <th className="p-4 font-semibold text-right">Valor</th>
              <th className="p-4 font-semibold text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedTransactions.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4">
                  {t.type === 'income' ? (
                    <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm">
                      <ArrowUpCircleIcon className="w-5 h-5" />
                      <span>Entrada</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-rose-600 font-medium text-sm">
                      <ArrowDownCircleIcon className="w-5 h-5" />
                      <span>Saída</span>
                    </div>
                  )}
                </td>
                <td className="p-4 font-medium text-slate-800">{t.description}</td>
                <td className="p-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {t.category}
                  </span>
                </td>
                <td className="p-4 text-slate-500 text-sm">
                  {new Date(t.date).toLocaleDateString('pt-BR')}
                </td>
                <td className={`p-4 text-right font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-slate-800'}`}>
                   {t.type === 'expense' && '- '}
                   {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(t.amount)}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => onDelete(t.id)}
                    className="text-slate-400 hover:text-rose-500 transition-colors p-2 rounded-full hover:bg-rose-50"
                    title="Excluir"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
