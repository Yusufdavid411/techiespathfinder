import React, { useState } from 'react';
import AuthForm from '../components/auth/AuthForm';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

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
        // Success - user will be redirected by the auth state change
        // For now, show mock success message
        alert(`Logged in as ${values.email} (mock)`);
      } else {
        setError(result.error || 'Login failed. Please check your credentials.');
      }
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
