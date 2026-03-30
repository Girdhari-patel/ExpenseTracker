import useTransactions from '../store/zustandStore.jsx';
import { ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';

const Summary = () => {
  const { Transactions } = useTransactions();

  const totalIncome = Transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = Transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="w-full h-full p-4 sm:p-6">
      {/* Grid: 1 column on mobile, 1 row for balance + 1 row for income/expense */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6">
        
        {/* Total Balance Card - Full width on top */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-slate-300 mb-2">
              <Wallet size={18} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Total Balance
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </h2>
          </div>
          {/* Subtle background decoration */}
          <div className="absolute -right-4 -bottom-4 text-white/5 transform -rotate-12 pointer-events-none">
            <Wallet size={120} />
          </div>
        </div>

        {/* Income & Expense Cards - Side by side on medium+ screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          
          {/* Income Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl text-emerald-600 dark:text-emerald-400">
                <ArrowUpCircle size={24} />
              </div>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Income
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              +${totalIncome.toLocaleString()}
            </p>
            <div className="mt-3 h-1.5 w-full bg-slate-50 dark:bg-slate-700/50 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          {/* Expense Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-50 dark:bg-red-900/30 rounded-xl text-red-600 dark:text-red-400">
                <ArrowDownCircle size={24} />
              </div>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Expenses
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              -${totalExpense.toLocaleString()}
            </p>
            <div className="mt-3 h-1.5 w-full bg-slate-50 dark:bg-slate-700/50 rounded-full overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Summary;
