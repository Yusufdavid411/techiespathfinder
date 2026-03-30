import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';
import useAuth from '../hooks/useAuth';

const Signup = () => {
  const { signup, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // If the user is already authenticated, send to dashboard to avoid signup page staying open.
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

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
        // After signup success, user is authenticated and we navigate to onboarding.
        navigate('/onboarding', { replace: true });
        return;
      }
      setError(result.error || 'Signup failed. Please try again.');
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
