
import React, { useState, useEffect } from 'react';
import { AuthView } from '../../src/pages/auth/AuthView';

type AuthStep = 'login' | 'signup' | 'forgot-password';

interface Props {
  onLoginSuccess: () => void;
}

export const AuthController: React.FC<Props> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<AuthStep>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Persistence logic is handled by the parent App component's initial state,
  // but we can ensure it triggers onLoginSuccess if needed.
  useEffect(() => {
    const remembered = localStorage.getItem('bubble_stock_remember_me');
    if (remembered === 'true') {
      onLoginSuccess();
    }
  }, [onLoginSuccess]);

  const handleLogin = async (email: string, pass: string, rememberMe: boolean) => {
    setLoading(true);
    setError(null);

    const AUTHORIZED_EMAIL = 'admin@bubblestock.ai';
    const AUTHORIZED_PASS = 'admin123';

    setTimeout(() => {
      setLoading(false);
      
      const normalizedInputEmail = email.toLowerCase().trim();
      
      if (normalizedInputEmail === AUTHORIZED_EMAIL && pass === AUTHORIZED_PASS) {
        if (rememberMe) {
          localStorage.setItem('bubble_stock_remember_me', 'true');
          localStorage.setItem('bubble_stock_operator_email', normalizedInputEmail);
        } else {
          localStorage.removeItem('bubble_stock_remember_me');
        }
        onLoginSuccess();
      } else {
        setError('Invalid Operator Credentials. Access Denied by Bubble Stock Security.');
      }
    }, 1200);
  };

  const handleSignup = async (email: string, pass: string) => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setLoading(false);
      alert('Operator profile initialized on Bubble Stock network. Please use authorized credentials to enter.');
      setStep('login');
    }, 1500);
  };

  const handleForgotPassword = async (email: string) => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setLoading(false);
      alert('Recovery sequence transmitted to protocol: ' + email);
      setStep('login');
    }, 1000);
  };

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
