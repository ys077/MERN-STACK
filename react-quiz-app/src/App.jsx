import { useCallback, useState } from 'react';
import { QUESTION_TIME_SECONDS, QUIZ_QUESTIONS } from './data/questions';
import StartScreen from './components/StartScreen';
import ProgressBar from './components/ProgressBar';
import Timer from './components/Timer';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  const handleStart = () => {
    setScreen('quiz');
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
  };

  const advanceQuestion = useCallback(
    (choiceIndex, timedOut) => {
      const question = QUIZ_QUESTIONS[currentIndex];
      setAnswers((prev) => [
        ...prev,
        {
          questionId: question.id,
          selectedIndex: choiceIndex,
          timedOut
        }
      ]);
      setSelectedOption(null);

      if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setScreen('result');
      }
    },
    [currentIndex]
  );

  const handleNext = () => {
    if (selectedOption === null) return;
    advanceQuestion(selectedOption, false);
  };

  const handleTimeUp = useCallback(() => {
    advanceQuestion(null, true);
  }, [advanceQuestion]);

  return (
    <div className="app-shell">
      <main className="quiz-container">
        {screen === 'start' && (
          <StartScreen
            totalQuestions={totalQuestions}
            timePerQuestion={QUESTION_TIME_SECONDS}
            onStart={handleStart}
          />
        )}

        {screen === 'quiz' && currentQuestion && (
          <section className="card quiz-card" aria-label="Active quiz question">
            <div className="quiz-topbar">
              <ProgressBar current={currentIndex + 1} total={totalQuestions} />
              <Timer
                key={currentQuestion.id}
                duration={QUESTION_TIME_SECONDS}
                onTimeUp={handleTimeUp}
              />
            </div>

            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              selectedOption={selectedOption}
              onSelectOption={setSelectedOption}
              onNext={handleNext}
              isLastQuestion={currentIndex === totalQuestions - 1}
            />
          </section>
        )}

        {screen === 'result' && (
          <ResultScreen
            questions={QUIZ_QUESTIONS}
            answers={answers}
            onRestart={handleStart}
          />
        )}
      </main>
    </div>
  );
}
