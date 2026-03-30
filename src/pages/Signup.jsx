import React, { useState } from 'react';
import AuthForm from '../components/auth/AuthForm';
import useAuth from '../hooks/useAuth';

const Signup = () => {
  const { signup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Your Full Name', required: true },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true },
    { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••', required: true, minLength: 6 },
    {
      name: 'confirmPassword',
      label: 'Confirm Password',
      type: 'password',
      placeholder: '••••••••',
      required: true,
      validator: (value, values) => {
        if (value !== values.password) {
          return 'Passwords do not match';
        }
        return null;
      },
    },
  ];

  const handleSubmit = async (values) => {
    setIsLoading(true);
    setError('');

    try {
      const result = await signup(values);
      if (result.success) {
        // Success - user will be redirected by the auth state change
        // For now, show mock success message
        alert(`Account created for ${values.fullName} (mock)`);
      } else {
        setError(result.error || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthForm
      title="Sign Up"
      fields={fields}
      onSubmit={handleSubmit}
      submitText={isLoading ? "Creating Account..." : "Create Account"}
      error={error}
      disabled={isLoading}
    />
  );
};

export default Signup;
