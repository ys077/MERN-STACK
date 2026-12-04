export default function AcademicStep({
  form,
  errors,
  onChange,
  onBlur,
  headingRef,
}) {
  return (
    <fieldset className="form-step">
      <legend className="sr-only">Academic Background</legend>
      <h2 ref={headingRef} tabIndex={-1} className="step-heading">
        Academic Background
      </h2>
      <p className="step-subtitle">
        Share your current institution and academic standing.
      </p>

      <div className="field-group">
        <label htmlFor="college" className="field-label">
          College / University{" "}
          <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          id="college"
          name="college"
          type="text"
          autoComplete="organization"
          placeholder="e.g., National Institute of Technology"
          value={form.college}
          onChange={onChange}
          onBlur={onBlur}
          aria-required="true"
          aria-invalid={Boolean(errors.college)}
          aria-describedby={errors.college ? "college-error" : undefined}
          className={`field-input ${errors.college ? "field-input--error" : ""}`}
        />
        {errors.college && (
          <p id="college-error" className="field-error" role="alert">
            {errors.college}
          </p>
        )}
      </div>

      <div className="field-row">
        <div className="field-group">
          <label htmlFor="department" className="field-label">
            Department / Major{" "}
            <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id="department"
            name="department"
            type="text"
            placeholder="e.g., Computer Science"
            value={form.department}
            onChange={onChange}
            onBlur={onBlur}
            aria-required="true"
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? "department-error" : undefined}
            className={`field-input ${errors.department ? "field-input--error" : ""}`}
          />
          {errors.department && (
            <p id="department-error" className="field-error" role="alert">
              {errors.department}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="cgpa" className="field-label">
            CGPA (out of 10){" "}
            <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id="cgpa"
            name="cgpa"
            type="number"
            step="0.01"
            min="0"
            max="10"
            placeholder="e.g., 8.50"
            value={form.cgpa}
            onChange={onChange}
            onBlur={onBlur}
            aria-required="true"
            aria-invalid={Boolean(errors.cgpa)}
            aria-describedby={errors.cgpa ? "cgpa-error" : "cgpa-hint"}
            className={`field-input ${errors.cgpa ? "field-input--error" : ""}`}
          />
          {errors.cgpa ? (
            <p id="cgpa-error" className="field-error" role="alert">
              {errors.cgpa}
            </p>
          ) : (
            <p id="cgpa-hint" className="field-hint">
              Enter a value between 0.00 and 10.00.
            </p>
          )}
        </div>
      </div>
    </fieldset>
  );
}
