function BillInput({ value, onChange, error }) {
  return (
    <div className="control-group">
      <label htmlFor="bill-amount" className="control-label">
        Bill Amount (INR)
      </label>
      <div className="input-wrapper">
        <span className="input-prefix" aria-hidden="true">
          &#8377;
        </span>
        <input
          id="bill-amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          className="number-input has-prefix"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'bill-error' : undefined}
        />
      </div>
      {error && (
        <p id="bill-error" className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default BillInput;
