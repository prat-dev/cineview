"use client";

import React, { createContext, useState, useEffect, ReactNode } from "react";
import type { User } from "@/types";
import { getUserById } from "@/lib/data";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user on component mount
    const checkUser = async () => {
      setLoading(true);
      // In a real app, you'd check a token or session
      const storedUserId = localStorage.getItem("cineview_user_id");
      if (storedUserId) {
        const fetchedUser = await getUserById(storedUserId);
        setUser(fetchedUser || null);
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const login = async (userId: string) => {
    setLoading(true);
    const fetchedUser = await getUserById(userId);
    setUser(fetchedUser || null);
    // In a real app, you'd get a token and store it
    if (fetchedUser) {
        localStorage.setItem("cineview_user_id", fetchedUser.id);
    }
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("cineview_user_id");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
