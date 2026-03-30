import React, { useState } from 'react';
import { PlusCircle, MinusCircle, Tag, DollarSign } from 'lucide-react';
import useTransactions from '../store/zustandStore.jsx';

const TransactionsForm = () => {
    const [type, setType] = useState('expense');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

 const handleSubmit = (e) => {
  e.preventDefault();
  const numAmount = +amount;
  if (!description.trim() || isNaN(numAmount) || numAmount <= 0){
    alert("Please enter a valid description and amount greater than zero.");
    return;
  } 
  useTransactions.getState().AddTransactions({ type, description, amount: numAmount });
  setDescription('');
  setAmount('');
  setType('expense');
};

  return (
    <div className="w-full h-full">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-3">
        <PlusCircle className="text-indigo-500" size={28} />
        Add Transaction
      </h2>

      <form className="space-y-5">
        {/* Description Field */}
        <div>
          <label htmlFor="text" className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-2">
            <Tag size={16} className="text-slate-400 dark:text-slate-500" />
            Description
          </label>
          <input
            type="text"
            id="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Grocery Shopping"
            className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-700 dark:text-slate-300"
          />
        </div>

        {/* Amount Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3 flex items-center gap-2">
            <DollarSign size={16} className="text-slate-400 dark:text-slate-500" />
            Transaction Type & Amount
          </label>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Expense Radio */}
            <label className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
              type === 'expense' 
              ? 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400' 
              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}>
              <input 
                type="radio" 
                name="type" 
                className="hidden" 
                checked={type === 'expense'}
                onChange={() => setType('expense')}
              />
              <MinusCircle size={18} />
              <span className="font-medium">Expense</span>
            </label>

            {/* Income Radio */}
            <label className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
              type === 'income' 
              ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}>
              <input 
                type="radio" 
                name="type" 
                className="hidden"
                checked={type === 'income'}
                onChange={() => setType('income')}
              />
              <PlusCircle size={18} />
              <span className="font-medium">Income</span>
            </label>
          </div>

          <input
            type="number"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onKeyDown={(e) => {
              if (["-", "+", "e", "E" , ".", ","].includes(e.key)) {
                e.preventDefault();
              }
            }}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-700 dark:text-slate-300"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          onClick={(e)=>handleSubmit(e)}
          className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-lg shadow-slate-200 dark:shadow-indigo-900/30 active:scale-[0.98]"
        >
          Add transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionsForm;