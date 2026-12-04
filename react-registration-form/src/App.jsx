import { useEffect, useRef, useState } from "react";
import StepIndicator from "./components/StepIndicator";
import PersonalStep from "./components/PersonalStep";
import AcademicStep from "./components/AcademicStep";
import CourseStep from "./components/CourseStep";
import ReviewStep from "./components/ReviewStep";
import SuccessScreen from "./components/SuccessScreen";
import { INITIAL_FORM, STEPS } from "./constants/registration";
import { validateField, validateStep } from "./utils/validation";
import "./App.css";

function generateReferenceId() {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `REG-${new Date().getFullYear()}-${randomPart}`;
}

export default function App() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  const headingRef = useRef(null);
  const isFirstRender = useRef(true);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!isSubmitted) {
      headingRef.current?.focus();
    }
  }, [currentStep, isSubmitted]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    setErrors((prev) => {
      if (!prev[name]) return prev;
      const message = validateField(name, nextValue);
      if (message) {
        return { ...prev, [name]: message };
      }
      const nextErrors = { ...prev };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const handleBlur = (event) => {
    const { name, value, type, checked } = event.target;
    const fieldValue = type === "checkbox" ? checked : value;
    const message = validateField(name, fieldValue);

    setErrors((prev) => {
      if (!message) {
        if (!prev[name]) return prev;
        const nextErrors = { ...prev };
        delete nextErrors[name];
        return nextErrors;
      }
      return { ...prev, [name]: message };
    });
  };

  const focusFirstError = (stepErrors) => {
    const firstKey = Object.keys(stepErrors)[0];
    if (firstKey) {
      document.getElementById(firstKey)?.focus();
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(currentStep, form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError(stepErrors);
      return;
    }
    setErrors({});
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleEditStep = (stepIndex) => {
    setErrors({});
    setCurrentStep(stepIndex);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (currentStep < STEPS.length - 1) {
      handleNext();
      return;
    }

    const stepErrors = validateStep(currentStep, form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError(stepErrors);
      return;
    }

    setIsSubmitting(true);
    submitTimerRef.current = setTimeout(() => {
      setReferenceId(generateReferenceId());
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setCurrentStep(0);
    setErrors({});
    setIsSubmitting(false);
    setIsSubmitted(false);
    setReferenceId("");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalStep
            form={form}
            errors={errors}
            onChange={handleChange}
            onBlur={handleBlur}
            headingRef={headingRef}
          />
        );
      case 1:
        return (
          <AcademicStep
            form={form}
            errors={errors}
            onChange={handleChange}
            onBlur={handleBlur}
            headingRef={headingRef}
          />
        );
      case 2:
        return (
          <CourseStep
            form={form}
            errors={errors}
            onChange={handleChange}
            headingRef={headingRef}
          />
        );
      case 3:
        return (
          <ReviewStep
            form={form}
            errors={errors}
            onChange={handleChange}
            onEditStep={handleEditStep}
            headingRef={headingRef}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="page-shell">
      <main className="registration-card">
        <header className="card-header">
          <p className="eyebrow">APK Infotech Cohort</p>
          <h1 className="page-title">Student Course Registration</h1>
        </header>

        {isSubmitted ? (
          <SuccessScreen
            form={form}
            referenceId={referenceId}
            onReset={handleReset}
          />
        ) : (
          <>
            <StepIndicator steps={STEPS} currentStep={currentStep} />

            <form onSubmit={handleSubmit} noValidate className="registration-form">
              {renderStep()}

              <div className="form-actions">
                {currentStep > 0 ? (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleBack}
                    disabled={isSubmitting}
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}

                {currentStep < STEPS.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleNext}
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Registration"}
                  </button>
                )}
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
