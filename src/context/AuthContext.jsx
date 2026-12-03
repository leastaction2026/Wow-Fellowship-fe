import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  getAccessToken,
  performSilentRefresh,
  setAccessToken,
  setOnSessionExpired,
} from '../services/apiClient';
import { authService } from '../services/auth.service';
import { ADMIN_ROLES } from '../utils/constants';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [sessionNotice, setSessionNotice] = useState('');

  const clearAuthState = useCallback((notice = '') => {
    setAccessToken(null);
    setAdmin(null);
    if (notice) {
      setSessionNotice(notice);
    }
  }, []);

  useEffect(() => {
    setOnSessionExpired((notice) => {
      clearAuthState(notice);
    });
    return () => setOnSessionExpired(null);
  }, [clearAuthState]);

  // Silent refresh on mount when an HttpOnly refresh cookie exists
  useEffect(() => {
    let isMounted = true;

    async function bootstrapSession() {
      const isAdminPath = window.location.pathname.startsWith('/admin');
      if (!isAdminPath) {
        if (isMounted) setIsInitializing(false);
        return;
      }

      try {
        // Reuse single-flight refresh lock so StrictMode double-mount never sends duplicate refresh requests
        const data = getAccessToken()
          ? await authService.getMe()
          : await performSilentRefresh();
        if (isMounted) {
          if (data?.accessToken) {
            setAccessToken(data.accessToken);
          }
          setAdmin(data?.admin || null);
        }
      } catch {
        if (isMounted) {
          setAccessToken(null);
          setAdmin(null);
        }
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    }

    bootstrapSession();
    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    setAccessToken(data.accessToken);
    setAdmin(data.admin);
    setSessionNotice('');
    return data.admin;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Clear local session state even if network/token already expired
    } finally {
      clearAuthState('');
    }
  }, [clearAuthState]);

  const refreshProfile = useCallback(async () => {
    const data = await authService.getMe();
    setAdmin(data.admin);
    return data.admin;
  }, []);

  const updateLocalAdmin = useCallback((partial) => {
    setAdmin((prev) => (prev ? { ...prev, ...partial } : prev));
  }, []);

  const clearSessionNotice = useCallback(() => setSessionNotice(''), []);

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      isSuperAdmin: admin?.role === ADMIN_ROLES.SUPER_ADMIN,
      isInitializing,
      sessionNotice,
      clearSessionNotice,
      login,
      logout,
      refreshProfile,
      updateLocalAdmin,
      clearAuthState,
    }),
    [
      admin,
      isInitializing,
      sessionNotice,
      clearSessionNotice,
      login,
      logout,
      refreshProfile,
      updateLocalAdmin,
      clearAuthState,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
