import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { getAuthMe } from '../services/api';
import { User as ApiUser } from '../services/types';

interface AuthContextType {
  currentUser: FirebaseUser | null;
  userData: ApiUser | null;
  loading: boolean;
  logout: () => Promise<void>;
  refreshUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<ApiUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Backend'den kullanıcı verilerini senkronize etme
  const fetchUserData = async () => {
    try {
      const data = await getAuthMe();
      setUserData(data);
    } catch (err) {
      console.error('Backend sync failed:', err);
      setUserData(null);
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          await user.reload();
          const refreshedUser = auth.currentUser;
          setCurrentUser(refreshedUser);

          if (refreshedUser?.emailVerified) {
            await fetchUserData();
          }
        } catch (error) {
          console.error("Auth sync error:", error);
          setCurrentUser(user);
        }
      } else {
        setCurrentUser(null);
        setUserData(null);
      }

      setLoading(false);
    });

    return unsub;
  }, []);

  const refreshUserData = async () => {
    if (auth.currentUser) {
      await fetchUserData();
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUserData(null);
      setCurrentUser(null);
      localStorage.removeItem('cf_turnstile_token');
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userData,
        loading,
        logout,
        refreshUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};