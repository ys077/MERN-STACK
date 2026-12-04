import { useEffect, useState } from 'react';

export default function Timer({ duration, onTimeUp }) {
  const [secondsLeft, setSecondsLeft] = useState(duration);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) {
      onTimeUp();
    }
  }, [secondsLeft, onTimeUp]);

  const isLow = secondsLeft <= 10;
  const isCritical = secondsLeft <= 5;

  return (
    <div
      className={`timer-badge ${isLow ? 'timer-low' : ''} ${isCritical ? 'timer-critical' : ''}`}
      role="timer"
      aria-live="polite"
      aria-label={`${secondsLeft} seconds remaining`}
    >
      <span className="timer-dot" aria-hidden="true" />
      <span>{secondsLeft}s left</span>
    </div>
  );
}
