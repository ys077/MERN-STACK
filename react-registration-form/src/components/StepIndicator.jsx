export default function StepIndicator({ steps, currentStep }) {
  return (
    <nav className="step-indicator" aria-label="Registration progress">
      <ol className="step-list">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const stateClass = isCompleted
            ? "step-item--completed"
            : isCurrent
              ? "step-item--current"
              : "step-item--upcoming";

          return (
            <li
              key={step.id}
              className={`step-item ${stateClass}`}
              aria-current={isCurrent ? "step" : undefined}
            >
              <span className="step-badge" aria-hidden="true">
                {isCompleted ? "✓" : index + 1}
              </span>
              <span className="step-label">{step.label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
