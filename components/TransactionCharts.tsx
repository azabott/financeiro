import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Transaction, COLORS } from '../types';

interface TransactionChartsProps {
  transactions: Transaction[];
}

const TransactionCharts: React.FC<TransactionChartsProps> = ({ transactions }) => {
  
  // Process data for Bar Chart (Income vs Expense per day)
  const chartData = useMemo(() => {
    const dataMap: { [key: string]: { date: string; income: number; expense: number } } = {};
    
    // Sort chronologically
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    // Show last 7 days or similar range logic, keeping simple for now
    sorted.forEach(t => {
      const dateKey = new Date(t.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
      if (!dataMap[dateKey]) {
        dataMap[dateKey] = { date: dateKey, income: 0, expense: 0 };
      }
      if (t.type === 'income') {
        dataMap[dateKey].income += t.amount;
      } else {
        dataMap[dateKey].expense += t.amount;
      }
    });

    return Object.values(dataMap);
  }, [transactions]);

  // Process data for Pie Chart (Expenses by Category)
  const pieData = useMemo(() => {
    const categoryMap: { [key: string]: number } = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });

    return Object.entries(categoryMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-10 shadow-sm border border-slate-100 text-center text-slate-400">
          Adicione transações para visualizar os gráficos.
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Bar Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Fluxo de Caixa (Últimos dias)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="date" 
                stroke="#94a3b8" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tickMargin={10} 
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(val) => `${val}`} 
              />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [`R$ ${value.toFixed(2)}`, '']}
              />
              <Bar 
                dataKey="income" 
                name="Entradas" 
                fill="#10b981" 
                radius={[4, 4, 0, 0]}
                barSize={20}
              />
              <Bar 
                dataKey="expense" 
                name="Saídas" 
                fill="#f43f5e" 
                radius={[4, 4, 0, 0]} 
                barSize={20}
              />
              <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Despesas por Categoria</h3>
        <div className="h-[300px] w-full flex items-center justify-center">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => `R$ ${value.toFixed(2)}`} 
                />
                <Legend 
                    layout="vertical" 
                    verticalAlign="middle" 
                    align="right"
                    iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div className="text-slate-400 text-sm">
               Sem dados de despesas para exibir.
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionCharts;