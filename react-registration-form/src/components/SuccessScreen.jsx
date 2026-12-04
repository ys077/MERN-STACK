import { COURSES } from "../constants/registration";

export default function SuccessScreen({ form, referenceId, onReset }) {
  const selectedCourse = COURSES.find((c) => c.id === form.course);

  return (
    <section className="success-screen" aria-labelledby="success-heading">
      <div className="success-icon" aria-hidden="true">
        ✓
      </div>
      <h2 id="success-heading" className="success-heading">
        Registration Submitted!
      </h2>
      <p className="success-message">
        Thank you, <strong>{form.name}</strong>. Your application for{" "}
        <strong>{selectedCourse ? selectedCourse.title : form.course}</strong>{" "}
        has been received.
      </p>

      <div className="success-details">
        <div className="review-row">
          <span className="success-label">Reference ID</span>
          <code className="reference-code">{referenceId}</code>
        </div>
        <div className="review-row">
          <span className="success-label">Confirmation Email</span>
          <span>{form.email}</span>
        </div>
        <div className="review-row">
          <span className="success-label">Institution</span>
          <span>{form.college}</span>
        </div>
      </div>

      <button type="button" className="btn btn-primary" onClick={onReset}>
        Register Another Student
      </button>
    </section>
  );
}
