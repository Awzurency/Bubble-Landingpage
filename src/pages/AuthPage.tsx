
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { AuthView } from '../../src/pages/auth/AuthView';

interface Props {
  onLoginSuccess: () => void;
}

/**
 * Page: AuthPage
 * Architecture: Consumes useAuth hook to handle entry security.
 */
export const AuthPage: React.FC<Props> = ({ onLoginSuccess }) => {
  const { step, setStep, handleLogin, handleSignup, handleForgotPassword, loading, error } = useAuth(onLoginSuccess);

  return (
    <AuthView 
      step={step}
      setStep={setStep}
      onLogin={handleLogin}
      onSignup={handleSignup}
      onForgotPassword={handleForgotPassword}
      loading={loading}
      error={error}
    />
  );
};
