import { COURSES } from "../constants/registration";

export default function CourseStep({
  form,
  errors,
  onChange,
  headingRef,
}) {
  const selectedCourse = COURSES.find((c) => c.id === form.course);

  return (
    <fieldset className="form-step">
      <legend className="sr-only">Course Selection</legend>
      <h2 ref={headingRef} tabIndex={-1} className="step-heading">
        Course Selection
      </h2>
      <p className="step-subtitle">
        Pick the program you would like to enroll in.
      </p>

      <div className="field-group">
        <label htmlFor="course" className="field-label">
          Preferred Course{" "}
          <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <select
          id="course"
          name="course"
          value={form.course}
          onChange={onChange}
          aria-required="true"
          aria-invalid={Boolean(errors.course)}
          aria-describedby={errors.course ? "course-error" : undefined}
          className={`field-input field-select ${errors.course ? "field-input--error" : ""}`}
        >
          <option value="">-- Select a course --</option>
          {COURSES.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title} ({course.duration})
            </option>
          ))}
        </select>
        {errors.course && (
          <p id="course-error" className="field-error" role="alert">
            {errors.course}
          </p>
        )}
      </div>

      {selectedCourse && (
        <div className="course-preview" aria-live="polite">
          <div className="course-preview-header">
            <h3 className="course-preview-title">{selectedCourse.title}</h3>
            <span className="course-badge">{selectedCourse.level}</span>
          </div>
          <p className="course-preview-desc">{selectedCourse.description}</p>
          <p className="course-preview-meta">
            Duration: <strong>{selectedCourse.duration}</strong>
          </p>
        </div>
      )}
    </fieldset>
  );
}
