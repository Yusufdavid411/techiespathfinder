import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const { login, isAuthenticated, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) return;
    if (user?.onboardingCompleted) {
      navigate('/dashboard', { replace: true });
    } else {
      navigate('/onboarding', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const fields = [
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true },
    { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••', required: true, minLength: 6 },
  ];

  const handleSubmit = async (values) => {
    setIsLoading(true);
    setError('');

    try {
      const result = await login(values);
      if (result.success) {
        // user is authenticated; use effect to route correctly.
        return;
      }
      // fallthrough powers error display below
      setError(result.error || 'Login failed. Please check your credentials.');
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthForm
      title="Login"
      fields={fields}
      onSubmit={handleSubmit}
      submitText={isLoading ? "Signing In..." : "Sign In"}
      error={error}
      disabled={isLoading}
    />
  );
};

export default Login;
