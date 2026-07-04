import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

const STORAGE_KEY = 'immoconnect_owner_logged_in';
const SIGNUP_DATE_KEY = 'immoconnect_owner_signup_date';
const SUBSCRIBED_KEY = 'immoconnect_owner_subscribed';

export const TRIAL_DAYS = 10;
export const SUBSCRIPTION_PRICE_FCFA = 1000;

interface AuthContextValue {
  isLoggedIn: boolean;
  isSubscribed: boolean;
  trialDaysLeft: number;
  needsPayment: boolean;
  login: () => void;
  register: () => void;
  logout: () => void;
  subscribe: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getTrialDaysLeft(): number {
  const signupDate = localStorage.getItem(SIGNUP_DATE_KEY);
  if (!signupDate) return TRIAL_DAYS;
  const daysSince = Math.floor((Date.now() - new Date(signupDate).getTime()) / (1000 * 60 * 60 * 24));
  return TRIAL_DAYS - daysSince;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem(STORAGE_KEY) === 'true');
  const [isSubscribed, setIsSubscribed] = useState(() => localStorage.getItem(SUBSCRIBED_KEY) === 'true');
  const [trialDaysLeft, setTrialDaysLeft] = useState(getTrialDaysLeft);

  const login = () => {
    if (!localStorage.getItem(SIGNUP_DATE_KEY)) {
      localStorage.setItem(SIGNUP_DATE_KEY, new Date().toISOString());
    }
    localStorage.setItem(STORAGE_KEY, 'true');
    setIsLoggedIn(true);
    setTrialDaysLeft(getTrialDaysLeft());
  };

  // Creating a brand new account always starts a fresh trial, regardless of
  // any subscription/trial state left over from a previous demo session.
  const register = () => {
    localStorage.setItem(SIGNUP_DATE_KEY, new Date().toISOString());
    localStorage.removeItem(SUBSCRIBED_KEY);
    localStorage.setItem(STORAGE_KEY, 'true');
    setIsSubscribed(false);
    setIsLoggedIn(true);
    setTrialDaysLeft(getTrialDaysLeft());
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setIsLoggedIn(false);
  };

  const subscribe = () => {
    localStorage.setItem(SUBSCRIBED_KEY, 'true');
    setIsSubscribed(true);
  };

  const needsPayment = trialDaysLeft <= 0 && !isSubscribed;

  return (
    <AuthContext.Provider value={{ isLoggedIn, isSubscribed, trialDaysLeft, needsPayment, login, register, logout, subscribe }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
