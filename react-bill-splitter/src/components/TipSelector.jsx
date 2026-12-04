const PRESET_TIPS = [5, 10, 15];

function TipSelector({ tip, onSelectTip, error }) {
  const numericTip = Number(tip);
  const isCustomActive =
    tip !== '' && !PRESET_TIPS.includes(numericTip);

  return (
    <div className="control-group">
      <span id="tip-group-label" className="control-label">
        Select Tip %
      </span>

      <div
        className="tip-grid"
        role="group"
        aria-labelledby="tip-group-label"
      >
        {PRESET_TIPS.map((preset) => {
          const isActive = tip !== '' && numericTip === preset;
          return (
            <button
              key={preset}
              type="button"
              className={`tip-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectTip(String(preset))}
              aria-pressed={isActive}
            >
              {preset}%
            </button>
          );
        })}

        <input
          id="custom-tip"
          type="number"
          step="0.5"
          placeholder="Custom"
          aria-label="Custom tip percentage"
          className={`number-input tip-custom-input ${isCustomActive ? 'active' : ''}`}
          value={PRESET_TIPS.includes(numericTip) ? '' : tip}
          onChange={(e) => onSelectTip(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'tip-error' : undefined}
        />
      </div>

      {error && (
        <p id="tip-error" className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default TipSelector;
