import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from '@models/User';
import {
  subscribeToAuthChanges,
  getUserFromFirestore,
  loginWithEmail,
  registerWithEmail,
  loginWithGoogle,
  logout as firebaseLogout,
  resetPassword,
} from '@services/firebase/auth.service';
import { STORAGE_KEYS } from '@utils/constants';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (email: string, password: string, name: string, role: 'admin' | 'usuario') => Promise<User>;
  googleSignIn: () => Promise<User>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.USER);
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await getUserFromFirestore(firebaseUser.uid);
        if (userData) {
          setUser(userData);
          localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
        } else {
          setUser(null);
          localStorage.removeItem(STORAGE_KEYS.USER);
        }
      } else {
        setUser(null);
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const userData = await loginWithEmail(email, password);
    setUser(userData);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    return userData;
  };

  const register = async (email: string, password: string, name: string, role: 'admin' | 'usuario') => {
    const userData = await registerWithEmail(email, password, name, role);
    setUser(userData);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    return userData;
  };

  const googleSignIn = async () => {
    const userData = await loginWithGoogle();
    setUser(userData);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    return userData;
  };

  const logout = async () => {
    await firebaseLogout();
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  const forgotPassword = async (email: string) => {
    await resetPassword(email);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleSignIn, logout, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
