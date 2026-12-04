import { COURSES } from "../constants/registration";

export default function ReviewStep({
  form,
  errors,
  onChange,
  onEditStep,
  headingRef,
}) {
  const selectedCourse = COURSES.find((c) => c.id === form.course);

  return (
    <fieldset className="form-step">
      <legend className="sr-only">Review & Confirm</legend>
      <h2 ref={headingRef} tabIndex={-1} className="step-heading">
        Review & Confirm
      </h2>
      <p className="step-subtitle">
        Verify your details below before completing your registration.
      </p>

      <div className="review-sections">
        <section className="review-card" aria-labelledby="review-personal">
          <div className="review-card-header">
            <h3 id="review-personal" className="review-card-title">
              Personal Details
            </h3>
            <button
              type="button"
              className="btn-link"
              onClick={() => onEditStep(0)}
            >
              Edit
            </button>
          </div>
          <dl className="review-list">
            <div className="review-row">
              <dt>Full Name</dt>
              <dd>{form.name}</dd>
            </div>
            <div className="review-row">
              <dt>Email</dt>
              <dd>{form.email}</dd>
            </div>
            <div className="review-row">
              <dt>Phone</dt>
              <dd>{form.phone}</dd>
            </div>
          </dl>
        </section>

        <section className="review-card" aria-labelledby="review-academic">
          <div className="review-card-header">
            <h3 id="review-academic" className="review-card-title">
              Academic Background
            </h3>
            <button
              type="button"
              className="btn-link"
              onClick={() => onEditStep(1)}
            >
              Edit
            </button>
          </div>
          <dl className="review-list">
            <div className="review-row">
              <dt>College</dt>
              <dd>{form.college}</dd>
            </div>
            <div className="review-row">
              <dt>Department</dt>
              <dd>{form.department}</dd>
            </div>
            <div className="review-row">
              <dt>CGPA</dt>
              <dd>{form.cgpa}</dd>
            </div>
          </dl>
        </section>

        <section className="review-card" aria-labelledby="review-course">
          <div className="review-card-header">
            <h3 id="review-course" className="review-card-title">
              Selected Course
            </h3>
            <button
              type="button"
              className="btn-link"
              onClick={() => onEditStep(2)}
            >
              Edit
            </button>
          </div>
          <dl className="review-list">
            <div className="review-row">
              <dt>Program</dt>
              <dd>{selectedCourse ? selectedCourse.title : form.course}</dd>
            </div>
            {selectedCourse && (
              <div className="review-row">
                <dt>Duration</dt>
                <dd>{selectedCourse.duration}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>

      <div className="field-group checkbox-group">
        <div className="checkbox-row">
          <input
            id="agree"
            name="agree"
            type="checkbox"
            checked={form.agree}
            onChange={onChange}
            aria-required="true"
            aria-invalid={Boolean(errors.agree)}
            aria-describedby={errors.agree ? "agree-error" : undefined}
            className="checkbox-input"
          />
          <label htmlFor="agree" className="checkbox-label">
            I confirm that the information provided above is accurate and agree
            to the course enrollment terms.{" "}
            <span className="required-mark" aria-hidden="true">*</span>
          </label>
        </div>
        {errors.agree && (
          <p id="agree-error" className="field-error" role="alert">
            {errors.agree}
          </p>
        )}
      </div>
    </fieldset>
  );
}
