import React, { useState } from 'react';

const AuthForm = ({ title, onSubmit, fields, submitText, error, disabled }) => {
  const initialFormState = fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {});
  const [values, setValues] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    fields.forEach((field) => {
      const value = values[field.name].trim();

      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required`;
      }

      if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          nextErrors[field.name] = 'Please enter a valid email address';
        }
      }

      if (field.minLength && value && value.length < field.minLength) {
        nextErrors[field.name] = `${field.label} must be at least ${field.minLength} characters`;
      }

      if (field.validator && value) {
        const customError = field.validator(value, values);
        if (customError) {
          nextErrors[field.name] = customError;
        }
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <div className="auth-form-container">
      <h1>{title}</h1>
      <form onSubmit={handleSubmit} noValidate>
        {fields.map((field) => (
          <label key={field.name} className="auth-field-label">
            {field.label}
            <input
              type={field.type}
              name={field.name}
              value={values[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              required={field.required}
              disabled={disabled}
            />
            {errors[field.name] && <small className="error-text">{errors[field.name]}</small>}
          </label>
        ))}

        {error && <div className="auth-error-message">{error}</div>}

        <button type="submit" className="button primary" disabled={disabled}>
          {submitText}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;
