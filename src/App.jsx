import Transactionlists from './Components/Transactionlists.jsx';
import TransactionsForm from './Components/TransactionsBar.jsx';
import Summary from './Components/Summary.jsx';
import GraphPart from './Components/Graph.jsx';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
      {/* Main container */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
            ExpenseTracker
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Welcome back! Here's a snapshot of your financial health.
          </p>
        </header>

        {/* Chart + Summary row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
          {/* Chart section */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900/70 dark:backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/80 dark:shadow-slate-950/50 border border-slate-100 dark:border-slate-800 p-6">
            <GraphPart />
          </div>

          {/* Summary section */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900/70 dark:backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/80 dark:shadow-slate-950/50 border border-slate-100 dark:border-slate-800">
            <Summary />
          </div>
        </div>

        {/* Form + List row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form section */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900/70 dark:backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/80 dark:shadow-slate-950/50 border border-slate-100 dark:border-slate-800 p-6">
            <TransactionsForm />
          </div>

          {/* Transaction list section */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900/70 dark:backdrop-blur-sm rounded-2xl shadow-lg shadow-slate-200/80 dark:shadow-slate-950/50 border border-slate-100 dark:border-slate-800 p-6">
            <Transactionlists />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
