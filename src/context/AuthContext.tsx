import { createContext, useContext, useState, type ReactNode } from 'react';
import { demoUser } from '@/data';

interface AuthValue { isAuthenticated: boolean; user: typeof demoUser | null; signInDemo: () => void; signOut: () => void; }
const AuthContext = createContext<AuthValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('taxsaathi-auth') === 'true');
  const signInDemo = () => { localStorage.setItem('taxsaathi-auth', 'true'); setIsAuthenticated(true); };
  const signOut = () => { localStorage.removeItem('taxsaathi-auth'); setIsAuthenticated(false); };
  return <AuthContext.Provider value={{ isAuthenticated, user: isAuthenticated ? demoUser : null, signInDemo, signOut }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used inside AuthProvider'); return ctx; }
