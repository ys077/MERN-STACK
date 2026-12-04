export default function PersonalStep({
  form,
  errors,
  onChange,
  onBlur,
  headingRef,
}) {
  return (
    <fieldset className="form-step">
      <legend className="sr-only">Personal Information</legend>
      <h2 ref={headingRef} tabIndex={-1} className="step-heading">
        Personal Information
      </h2>
      <p className="step-subtitle">
        Tell us who you are so we can send your enrollment details.
      </p>

      <div className="field-group">
        <label htmlFor="name" className="field-label">
          Full Name <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="e.g., Priya Sharma"
          value={form.name}
          onChange={onChange}
          onBlur={onBlur}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`field-input ${errors.name ? "field-input--error" : ""}`}
        />
        {errors.name && (
          <p id="name-error" className="field-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="email" className="field-label">
          Email Address <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="e.g., priya.sharma@example.com"
          value={form.email}
          onChange={onChange}
          onBlur={onBlur}
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`field-input ${errors.email ? "field-input--error" : ""}`}
        />
        {errors.email && (
          <p id="email-error" className="field-error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="phone" className="field-label">
          Phone Number <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="e.g., +91 98765 43210"
          value={form.phone}
          onChange={onChange}
          onBlur={onBlur}
          aria-required="true"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
          className={`field-input ${errors.phone ? "field-input--error" : ""}`}
        />
        {errors.phone ? (
          <p id="phone-error" className="field-error" role="alert">
            {errors.phone}
          </p>
        ) : (
          <p id="phone-hint" className="field-hint">
            Include 10 to 15 digits (country code optional).
          </p>
        )}
      </div>
    </fieldset>
  );
}
