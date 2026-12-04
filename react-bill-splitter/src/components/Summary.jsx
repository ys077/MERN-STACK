const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatINR(amount) {
  return inrFormatter.format(Number.isFinite(amount) ? amount : 0);
}

function Summary({
  tipAmount,
  total,
  perPerson,
  hasErrors,
  isDefault,
  onReset,
}) {
  return (
    <section className="summary-panel" aria-label="Bill split summary">
      <div className="summary-rows">
        <div className="summary-row">
          <div className="summary-label">
            <span className="summary-title">Tip Amount</span>
            <span className="summary-sub">Total gratuity</span>
          </div>
          <span className="summary-amount">{formatINR(tipAmount)}</span>
        </div>

        <div className="summary-row">
          <div className="summary-label">
            <span className="summary-title">Total Bill</span>
            <span className="summary-sub">Bill + Tip</span>
          </div>
          <span className="summary-amount">{formatINR(total)}</span>
        </div>

        <div className="summary-row highlight">
          <div className="summary-label">
            <span className="summary-title">Per Person</span>
            <span className="summary-sub">Each person pays</span>
          </div>
          <span className="summary-amount">{formatINR(perPerson)}</span>
        </div>

        {hasErrors && (
          <p className="summary-warning" role="status">
            Fix the input errors to calculate valid split amounts.
          </p>
        )}
      </div>

      <button
        type="button"
        className="reset-btn"
        onClick={onReset}
        disabled={isDefault}
      >
        Reset
      </button>
    </section>
  );
}

export default Summary;
