import useTransactions from '../store/zustandStore.jsx';
import { TrendingDown, TrendingUp, Calendar, Inbox, Trash2, Trash } from 'lucide-react';

const Transactionlists = () => {
  
  const transactions = useTransactions((state) => state.Transactions);

  // Assuming you have a clearTransactions action in your store
  const clearTransactions = useTransactions((state) => state.ClearTransactions);

  // Assuming you have a deleteTransaction action in your store
  const deleteTransaction = useTransactions((state) => state.DeleteTransactions);

  return (
    <div className="w-full h-full">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200 tracking-tight">
            Recent Transactions
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Your latest financial movements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Clear All Button - Only shows if there are transactions */}
          {transactions.length > 0 && (
            <button
              onClick={() => {
                if(window.confirm("Are you sure you want to delete all transactions?")) {
                  clearTransactions();
                }
              }}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-lg transition-colors border border-red-100 dark:border-red-500/20"
            >
              <Trash size={16} />
              Clear All
            </button>
          )}
          
          <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold rounded-full uppercase tracking-wider">
            {transactions.length} Total
          </span>
        </div>
      </div>

      {/* List Section */}
      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
          <div className="p-4 bg-white dark:bg-slate-900 rounded-full shadow-sm mb-4">
            <Inbox className="text-slate-300 dark:text-slate-600" size={32} />
          </div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">No transactions yet</p>
          <p className="text-slate-400 dark:text-slate-500 text-sm">Add one to get started</p>
        </div>
      ) : (
        <ul className="space-y-3 overflow-y-auto" style={{ maxHeight: '400px' }}>
          {transactions.map((transaction, index) => (
            <li
              key={transaction.id || index}
              className="group flex justify-between items-center p-4 bg-white dark:bg-slate-800/50 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-500/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-lg transition-colors ${
                  transaction.type === 'expense' 
                    ? 'bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 group-hover:bg-red-100 dark:group-hover:bg-red-500/20' 
                    : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-500/20'
                }`}>
                  {transaction.type === 'expense' ? <TrendingDown size={20} /> : <TrendingUp size={20} />}
                </div>

                <div className="flex-grow">
                  <h3 className="text-slate-700 dark:text-slate-200 font-semibold leading-none mb-1 capitalize">
                    {transaction.description}
                  </h3>
                  <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 text-xs">
                    <Calendar size={12} />
                    <span>{transaction.date}{transaction.time ? ` at ${transaction.time}` : ''}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className={`text-lg font-bold ${
                    transaction.type === 'expense' ? 'text-red-600 dark:text-red-500' : 'text-emerald-600 dark:text-emerald-500'
                  }`}>
                    {transaction.type === 'expense' ? '-' : '+'}${Number(transaction.amount).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button title="Delete" onClick={()=>{deleteTransaction(transaction.id)}} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/20 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Transactionlists;