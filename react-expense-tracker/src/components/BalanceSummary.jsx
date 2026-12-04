function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export default function BalanceSummary({
  balance,
  totalIncome,
  totalExpense,
  transactionCount,
  hasActiveFilters,
}) {
  return (
    <section className="summary-section" aria-label="Financial summary">
      <div className="summary-grid">
        <article className="summary-card summary-balance">
          <span className="summary-label">
            Net Balance {hasActiveFilters ? '(Filtered)' : ''}
          </span>
          <strong
            className={`summary-value ${balance < 0 ? 'is-negative' : 'is-positive'}`}
          >
            {formatCurrency(balance)}
          </strong>
          <span className="summary-meta">
            {transactionCount} {transactionCount === 1 ? 'transaction' : 'transactions'}
          </span>
        </article>

        <article className="summary-card summary-income">
          <span className="summary-label">Total Income</span>
          <strong className="summary-value is-income">
            +{formatCurrency(totalIncome)}
          </strong>
        </article>

        <article className="summary-card summary-expense">
          <span className="summary-label">Total Expenses</span>
          <strong className="summary-value is-expense">
            -{formatCurrency(totalExpense)}
          </strong>
        </article>
      </div>
    </section>
  );
}
