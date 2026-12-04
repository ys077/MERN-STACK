import OptionButton from './OptionButton';

export default function QuestionCard({
  question,
  selectedOption,
  onSelectOption,
  onNext,
  isLastQuestion
}) {
  return (
    <article className="question-card" aria-labelledby={`question-${question.id}`}>
      <div className="question-header">
        <span className="category-tag">{question.category}</span>
      </div>

      <h2 id={`question-${question.id}`} className="question-text">
        {question.question}
      </h2>

      <div className="options-list" role="group" aria-label="Answer choices">
        {question.options.map((optionText, index) => (
          <OptionButton
            key={`${question.id}-opt-${index}`}
            index={index}
            label={optionText}
            isSelected={selectedOption === index}
            onSelect={onSelectOption}
          />
        ))}
      </div>

      <div className="question-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onNext}
          disabled={selectedOption === null}
        >
          {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </article>
  );
}
