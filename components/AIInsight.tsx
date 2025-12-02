import React, { useState } from 'react';
import { Transaction } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { SparklesIcon } from '@heroicons/react/24/solid';
import ReactMarkdown from 'react-markdown';

interface AIInsightProps {
  transactions: Transaction[];
}

const AIInsight: React.FC<AIInsightProps> = ({ transactions }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerateInsight = async () => {
    if (transactions.length === 0) return;
    setLoading(true);
    setIsOpen(true);
    const result = await getFinancialAdvice(transactions);
    setInsight(result);
    setLoading(false);
  };

  // Always show the banner, even if few transactions, to encourage usage. 
  // We can handle the "not enough data" inside the service or prompt response if needed, 
  // but purely for UI matching, we show it.

  return (
    <div className="w-full">
        {!isOpen ? (
             <div className="bg-[#0056D2] rounded-2xl p-6 shadow-xl shadow-blue-200 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <SparklesIcon className="w-6 h-6 text-cyan-300" />
                        <h2 className="text-xl font-bold">Assistente Financeiro IA</h2>
                    </div>
                    <p className="text-blue-100 text-sm max-w-2xl">
                        Clique em "Gerar Insights" para receber uma análise inteligente dos seus gastos e dicas personalizadas para economizar, powered by Gemini.
                    </p>
                </div>
                
                <button 
                    onClick={handleGenerateInsight}
                    className="relative z-10 bg-white/20 hover:bg-white/30 text-white border border-white/40 font-semibold py-2 px-6 rounded-lg transition-all flex items-center gap-2 whitespace-nowrap backdrop-blur-sm"
                >
                    <SparklesIcon className="w-4 h-4" />
                    Gerar Insights
                </button>

                 {/* Decorative background elements */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-20 -mr-16 -mt-32"></div>
                 <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500 rounded-full opacity-20 -ml-16 -mb-24"></div>
            </div>
        ) : (
            <div className="bg-[#0056D2] text-white rounded-2xl p-6 shadow-xl shadow-blue-200 border border-blue-700 relative overflow-hidden transition-all">
                 <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-2">
                             <div className="p-2 bg-white/20 rounded-lg">
                                <SparklesIcon className="w-6 h-6 text-cyan-300" />
                             </div>
                             <div>
                                 <h3 className="text-xl font-bold">Insight Gemini</h3>
                                 <p className="text-xs text-blue-200">Análise baseada nos seus dados recentes</p>
                             </div>
                        </div>
                        <button 
                            onClick={() => setIsOpen(false)} 
                            className="text-blue-200 hover:text-white bg-black/20 hover:bg-black/30 px-3 py-1 rounded-full text-xs font-medium transition-colors"
                        >
                            Fechar
                        </button>
                    </div>
                    
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-8 space-y-4">
                            <div className="w-10 h-10 border-4 border-cyan-300 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-blue-100 font-medium animate-pulse">Analisando suas transações com IA...</p>
                        </div>
                    ) : (
                        <div className="bg-white/10 rounded-xl p-6 border border-white/10 backdrop-blur-sm">
                            <div className="prose prose-invert prose-sm max-w-none">
                                <ReactMarkdown>{insight || ''}</ReactMarkdown>
                            </div>
                        </div>
                    )}
                 </div>
                 {/* Decorative background elements */}
                 <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-20 -mr-32 -mt-32 blur-3xl"></div>
                 <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600 rounded-full opacity-20 -ml-20 -mb-20 blur-2xl"></div>
            </div>
        )}
    </div>
  );
};

export default AIInsight;