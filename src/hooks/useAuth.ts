
import { useState, useEffect } from 'react';

type AuthStep = 'login' | 'signup' | 'forgot-password';

/**
 * Hook: useAuth
 * Architecture: Replaced AuthController to manage session and auth transitions.
 * Prepares the app for real token-based auth with the FastAPI backend.
 */
export const useAuth = (onLoginSuccess: () => void) => {
  const [step, setStep] = useState<AuthStep>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    const AUTHORIZED_PASS = 'bubble2025';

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
        setError('Invalid Operator Credentials. Access Denied.');
      }
    }, 1200);
  };

  const handleSignup = async (email: string, pass: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Operator profile initialized.');
      setStep('login');
    }, 1500);
  };

  const handleForgotPassword = async (email: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Recovery transmitted.');
      setStep('login');
    }, 1000);
  };

  return { step, setStep, handleLogin, handleSignup, handleForgotPassword, loading, error };
};
