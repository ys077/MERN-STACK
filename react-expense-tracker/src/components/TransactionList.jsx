import TransactionRow from './TransactionRow';

export default function TransactionList({
  transactions,
  editingId,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card list-card" aria-labelledby="transactions-heading">
      <div className="list-header">
        <h2 id="transactions-heading" className="section-title">
          Transactions
        </h2>
        <span className="list-count">{transactions.length} shown</span>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-state">
          No transactions match the current filters. Add a transaction to get started.
        </p>
      ) : (
        <ul className="transaction-list">
          {transactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              isEditing={transaction.id === editingId}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
