import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { signInAnon, onAuthChange } from '../services/auth';
import { createUserProfile, getUserProfile } from '../services/scoreService';

interface AuthState {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthState>({ user: null, loading: true });

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });

  useEffect(() => {
    const unsubscribe = onAuthChange(async (user) => {
      if (user) {
        // Ensure user profile exists
        const profile = await getUserProfile(user.uid).catch(() => null);
        if (!profile) {
          await createUserProfile(user.uid, `Oyuncu_${user.uid.slice(0, 5)}`).catch(() => {});
        }
      }
      setState({ user, loading: false });
    });

    // Auto sign in anonymously
    signInAnon().catch(() => setState({ user: null, loading: false }));

    return unsubscribe;
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
};
