import { useMemo, useState } from 'react';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export default function CategoryChart({ transactions }) {
  const [chartType, setChartType] = useState('expense');

  const chartData = useMemo(() => {
    const matching = transactions.filter((tx) => tx.type === chartType);
    const total = matching.reduce((sum, tx) => sum + tx.amount, 0);

    if (total === 0) {
      return { total: 0, items: [] };
    }

    const grouped = matching.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

    const items = Object.entries(grouped)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: (amount / total) * 100,
      }))
      .sort((a, b) => b.amount - a.amount);

    return { total, items };
  }, [transactions, chartType]);

  return (
    <section className="card chart-card" aria-labelledby="category-chart-heading">
      <div className="chart-header">
        <h2 id="category-chart-heading" className="section-title">
          Category Breakdown
        </h2>
        <div className="chart-toggle" role="group" aria-label="Chart transaction type">
          <button
            type="button"
            className={`chart-toggle-btn${chartType === 'expense' ? ' is-active' : ''}`}
            onClick={() => setChartType('expense')}
            aria-pressed={chartType === 'expense'}
          >
            Expenses
          </button>
          <button
            type="button"
            className={`chart-toggle-btn${chartType === 'income' ? ' is-active' : ''}`}
            onClick={() => setChartType('income')}
            aria-pressed={chartType === 'income'}
          >
            Income
          </button>
        </div>
      </div>

      {chartData.items.length === 0 ? (
        <p className="empty-state">
          No {chartType} transactions for the selected filters.
        </p>
      ) : (
        <ul className="chart-bars" aria-label={`${chartType} breakdown by category`}>
          {chartData.items.map((item) => {
            const pctText = `${item.percentage.toFixed(1)}%`;
            return (
              <li key={item.category} className="chart-row">
                <div className="chart-row-meta">
                  <span className="chart-category">{item.category}</span>
                  <span className="chart-values">
                    {formatCurrency(item.amount)} ({pctText})
                  </span>
                </div>
                <div
                  className="chart-track"
                  role="progressbar"
                  aria-label={`${item.category} share`}
                  aria-valuenow={Math.round(item.percentage)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`chart-fill type-${chartType}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
