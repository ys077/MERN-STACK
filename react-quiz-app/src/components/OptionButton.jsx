const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function OptionButton({ index, label, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`option-btn ${isSelected ? 'option-selected' : ''}`}
      onClick={() => onSelect(index)}
      aria-pressed={isSelected}
    >
      <span className="option-letter" aria-hidden="true">
        {OPTION_LETTERS[index] ?? index + 1}
      </span>
      <span className="option-text">{label}</span>
    </button>
  );
}
