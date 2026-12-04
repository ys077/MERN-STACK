function PeopleInput({ value, onChange, error }) {
  return (
    <div className="control-group">
      <label htmlFor="people-count" className="control-label">
        Number of People
      </label>
      <input
        id="people-count"
        type="number"
        step="1"
        placeholder="1"
        className="number-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'people-error' : undefined}
      />
      {error && (
        <p id="people-error" className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default PeopleInput;
