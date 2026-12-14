import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import AuthModal from '../components/AuthModal';

const AuthContext = createContext(null);
const USER_KEY = 'linkvalue_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage(USER_KEY, null);
  const [authMode, setAuthMode] = useState(null);

  const login = useCallback(
    (nextUser) => {
      setUser(nextUser);
      setAuthMode(null);
    },
    [setUser]
  );

  const logout = useCallback(() => setUser(null), [setUser]);

  const value = useMemo(
    () => ({ user, login, logout, openAuth: setAuthMode }),
    [user, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onModeChange={setAuthMode}
          onAuthenticated={login}
        />
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
