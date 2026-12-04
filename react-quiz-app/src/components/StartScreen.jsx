export default function StartScreen({ totalQuestions, timePerQuestion, onStart }) {
  return (
    <section className="card start-card" aria-labelledby="quiz-title">
      <span className="pill">Frontend Fundamentals</span>
      <h1 id="quiz-title" className="hero-title">
        Web &amp; React Knowledge Quiz
      </h1>
      <p className="hero-subtitle">
        Test your understanding of React, modern JavaScript, CSS, and accessible HTML.
        Each question has a {timePerQuestion}-second countdown.
      </p>

      <dl className="quiz-stats">
        <div className="stat-box">
          <dt>Questions</dt>
          <dd>{totalQuestions}</dd>
        </div>
        <div className="stat-box">
          <dt>Time / Question</dt>
          <dd>{timePerQuestion}s</dd>
        </div>
        <div className="stat-box">
          <dt>Format</dt>
          <dd>Multiple Choice</dd>
        </div>
      </dl>

      <ul className="rules-list">
        <li>One question is displayed at a time with live progress tracking.</li>
        <li>If the {timePerQuestion}-second timer reaches 0, the quiz advances automatically.</li>
        <li>Review every answer with explanations at the end.</li>
      </ul>

      <button type="button" className="btn btn-primary btn-lg" onClick={onStart}>
        Start Quiz
      </button>
    </section>
  );
}
