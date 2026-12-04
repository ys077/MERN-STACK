const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateField(field, value) {
  switch (field) {
    case "name": {
      const trimmed = value.trim();
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    }
    case "email": {
      const trimmed = value.trim();
      if (!trimmed) return "Email address is required.";
      if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address.";
      return "";
    }
    case "phone": {
      const trimmed = value.trim();
      const digitsOnly = trimmed.replace(/\D/g, "");
      if (!trimmed) return "Phone number is required.";
      if (!/^\+?[0-9\s()-]+$/.test(trimmed) || digitsOnly.length < 10 || digitsOnly.length > 15) {
        return "Enter a valid phone number (10 to 15 digits).";
      }
      return "";
    }
    case "college": {
      const trimmed = value.trim();
      if (!trimmed) return "College or university name is required.";
      if (trimmed.length < 2) return "Enter at least 2 characters.";
      return "";
    }
    case "department": {
      const trimmed = value.trim();
      if (!trimmed) return "Department or major is required.";
      if (trimmed.length < 2) return "Enter at least 2 characters.";
      return "";
    }
    case "cgpa": {
      const trimmed = String(value).trim();
      if (!trimmed) return "CGPA is required.";
      const num = Number(trimmed);
      if (Number.isNaN(num) || num < 0 || num > 10) {
        return "CGPA must be a number between 0.00 and 10.00.";
      }
      return "";
    }
    case "course": {
      if (!value) return "Please select a course to continue.";
      return "";
    }
    case "agree": {
      if (!value) return "You must confirm that the information is accurate.";
      return "";
    }
    default:
      return "";
  }
}

const STEP_FIELDS = [
  ["name", "email", "phone"],
  ["college", "department", "cgpa"],
  ["course"],
  ["agree"],
];

export function validateStep(stepIndex, form) {
  const fields = STEP_FIELDS[stepIndex] || [];
  const errors = {};

  for (const field of fields) {
    const message = validateField(field, form[field]);
    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}
