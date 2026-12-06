import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { adminService } from '../services/adminService';

const TOKEN_STORAGE_KEY = 'anu_portfolio_admin_token';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [admin, setAdmin] = useState(null);
  const [checkingSession, setCheckingSession] = useState(Boolean(token));

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAdmin(null);
    setCheckingSession(false);
  }, []);

  useEffect(() => {
    if (!token) {
      setCheckingSession(false);
      return;
    }

    let cancelled = false;
    setCheckingSession(true);

    adminService
      .getProfile(token)
      .then((res) => {
        if (!cancelled) {
          setAdmin(res?.admin || null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          logout();
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCheckingSession(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, logout]);

  const login = useCallback(async (credentials) => {
    const res = await adminService.login(credentials);
    if (res?.token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, res.token);
      setToken(res.token);
      setAdmin(res.admin);
    }
    return res;
  }, []);

  const value = {
    token,
    admin,
    isAuthenticated: Boolean(token && admin),
    checkingSession,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
