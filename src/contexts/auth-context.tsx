
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/lib/types';
import { users } from '@/lib/data';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (uid: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUserUid = localStorage.getItem('user_uid');
    if (storedUserUid) {
      const foundUser = users.find(u => u.uid === storedUserUid);
      setUser(foundUser || null);
    }
  }, []);

  const login = (uid: string) => {
    const foundUser = users.find(u => u.uid === uid);
    if (foundUser) {
      localStorage.setItem('user_uid', foundUser.uid);
      setUser(foundUser);
    }
  };

  const logout = () => {
    localStorage.removeItem('user_uid');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
