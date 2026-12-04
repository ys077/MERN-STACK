export default function ResultScreen({ questions, answers, onRestart }) {
  const score = answers.reduce((total, answer) => {
    const question = questions.find((q) => q.id === answer.questionId);
    if (question && answer.selectedIndex === question.correctIndex) {
      return total + 1;
    }
    return total;
  }, 0);

  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  let performanceLabel = 'Keep Practicing';
  if (percentage >= 85) {
    performanceLabel = 'Excellent Mastery';
  } else if (percentage >= 60) {
    performanceLabel = 'Solid Understanding';
  }

  return (
    <section className="card result-card" aria-labelledby="results-heading">
      <div className="result-summary">
        <span className="pill">{performanceLabel}</span>
        <h1 id="results-heading" className="result-title">
          You scored {score} out of {totalQuestions}
        </h1>
        <p className="result-subtitle">
          Final accuracy: <strong>{percentage}%</strong>
        </p>
        <button type="button" className="btn btn-primary btn-lg" onClick={onRestart}>
          Restart Quiz
        </button>
      </div>

      <div className="review-section">
        <h2 className="review-heading">Answer Review</h2>
        <ol className="review-list">
          {questions.map((question, idx) => {
            const answer = answers.find((a) => a.questionId === question.id);
            const isTimedOut = !answer || answer.timedOut || answer.selectedIndex === null;
            const isCorrect = !isTimedOut && answer.selectedIndex === question.correctIndex;

            let statusText = 'Wrong';
            let statusClass = 'status-wrong';
            if (isTimedOut) {
              statusText = 'Timed Out';
              statusClass = 'status-timeout';
            } else if (isCorrect) {
              statusText = 'Correct';
              statusClass = 'status-correct';
            }

            const selectedLabel =
              answer && answer.selectedIndex !== null
                ? question.options[answer.selectedIndex]
                : 'No answer selected';

            return (
              <li key={question.id} className={`review-item ${statusClass}`}>
                <div className="review-item-header">
                  <span className="review-number">Q{idx + 1}</span>
                  <span className={`status-badge ${statusClass}`}>{statusText}</span>
                </div>

                <p className="review-question">{question.question}</p>

                <div className="review-answers">
                  <p>
                    <strong>Your answer:</strong> {selectedLabel}
                  </p>
                  {!isCorrect && (
                    <p>
                      <strong>Correct answer:</strong> {question.options[question.correctIndex]}
                    </p>
                  )}
                </div>

                <p className="review-explanation">{question.explanation}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
