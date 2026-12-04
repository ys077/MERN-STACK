function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TransactionRow({
  transaction,
  isEditing,
  onEdit,
  onDelete,
}) {
  const isIncome = transaction.type === 'income';

  return (
    <li className={`transaction-row${isEditing ? ' is-editing' : ''}`}>
      <div className="transaction-info">
        <div className="transaction-title-row">
          <span className="transaction-title">{transaction.title}</span>
          <span className={`category-badge type-${transaction.type}`}>
            {transaction.category}
          </span>
        </div>
        <span className="transaction-date">{formatDate(transaction.date)}</span>
      </div>

      <div className="transaction-actions-group">
        <span className={`transaction-amount ${isIncome ? 'is-income' : 'is-expense'}`}>
          {isIncome ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </span>

        <div className="row-buttons">
          <button
            type="button"
            className="btn-icon"
            onClick={() => onEdit(transaction)}
            aria-label={`Edit ${transaction.title}`}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-icon btn-danger"
            onClick={() => onDelete(transaction.id)}
            aria-label={`Delete ${transaction.title}`}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
