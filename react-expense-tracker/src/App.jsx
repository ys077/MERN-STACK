import { useEffect, useMemo, useReducer, useState } from 'react';
import BalanceSummary from './components/BalanceSummary';
import TransactionForm from './components/TransactionForm';
import Filters from './components/Filters';
import TransactionList from './components/TransactionList';
import CategoryChart from './components/CategoryChart';
import './App.css';

const STORAGE_KEY = 'expense_tracker_transactions';

const CATEGORIES_BY_TYPE = {
  expense: [
    'Food & Dining',
    'Housing & Rent',
    'Transportation',
    'Utilities',
    'Entertainment',
    'Healthcare',
    'Shopping',
    'Other',
  ],
  income: ['Salary', 'Freelance', 'Investments', 'Gift', 'Other'],
};

const ALL_CATEGORIES = Array.from(
  new Set([...CATEGORIES_BY_TYPE.expense, ...CATEGORIES_BY_TYPE.income])
);

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function transactionsReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [{ ...action.payload, id: createId() }, ...state];
    case 'UPDATE':
      return state.map((tx) =>
        tx.id === action.payload.id ? { ...action.payload } : tx
      );
    case 'DELETE':
      return state.filter((tx) => tx.id !== action.payload);
    default:
      return state;
  }
}

export default function App() {
  const [transactions, dispatch] = useReducer(
    transactionsReducer,
    undefined,
    loadTransactions
  );
  const [editingId, setEditingId] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [transactions]);

  const editingTransaction = useMemo(
    () => transactions.find((tx) => tx.id === editingId) || null,
    [transactions, editingId]
  );

  const availableMonths = useMemo(() => {
    const monthSet = new Set(
      transactions
        .map((tx) => (typeof tx.date === 'string' ? tx.date.slice(0, 7) : ''))
        .filter(Boolean)
    );
    return Array.from(monthSet).sort((a, b) => b.localeCompare(a));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        const matchesMonth =
          selectedMonth === 'all' || tx.date.startsWith(selectedMonth);
        const matchesCategory =
          selectedCategory === 'all' || tx.category === selectedCategory;
        return matchesMonth && matchesCategory;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, selectedMonth, selectedCategory]);

  const summary = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, tx) => {
        if (tx.type === 'income') {
          acc.totalIncome += tx.amount;
          acc.balance += tx.amount;
        } else {
          acc.totalExpense += tx.amount;
          acc.balance -= tx.amount;
        }
        return acc;
      },
      { totalIncome: 0, totalExpense: 0, balance: 0 }
    );
  }, [filteredTransactions]);

  const handleSaveTransaction = (txData) => {
    if (txData.id) {
      dispatch({ type: 'UPDATE', payload: txData });
      setEditingId(null);
    } else {
      dispatch({ type: 'ADD', payload: txData });
    }
  };

  const handleEditTransaction = (tx) => {
    setEditingId(tx.id);
  };

  const handleDeleteTransaction = (id) => {
    dispatch({ type: 'DELETE', payload: id });
    if (editingId === id) {
      setEditingId(null);
    }
  };

  const handleResetFilters = () => {
    setSelectedMonth('all');
    setSelectedCategory('all');
  };

  const hasActiveFilters =
    selectedMonth !== 'all' || selectedCategory !== 'all';

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Expense Tracker</h1>
        <p className="app-subtitle">
          Track income, expenses, and category spending with local persistence
        </p>
      </header>

      <main className="app-main">
        <BalanceSummary
          balance={summary.balance}
          totalIncome={summary.totalIncome}
          totalExpense={summary.totalExpense}
          transactionCount={filteredTransactions.length}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="dashboard-grid">
          <div className="dashboard-sidebar">
            <TransactionForm
              key={editingTransaction ? editingTransaction.id : 'new'}
              categoriesByType={CATEGORIES_BY_TYPE}
              editingTransaction={editingTransaction}
              onSave={handleSaveTransaction}
              onCancelEdit={() => setEditingId(null)}
            />
            <CategoryChart transactions={filteredTransactions} />
          </div>

          <div className="dashboard-content">
            <Filters
              months={availableMonths}
              categories={ALL_CATEGORIES}
              selectedMonth={selectedMonth}
              selectedCategory={selectedCategory}
              onMonthChange={setSelectedMonth}
              onCategoryChange={setSelectedCategory}
              onReset={handleResetFilters}
            />
            <TransactionList
              transactions={filteredTransactions}
              editingId={editingId}
              onEdit={handleEditTransaction}
              onDelete={handleDeleteTransaction}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
