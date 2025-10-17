"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '@/types/fitness';
import { storage } from '@/lib/storage';
import { v4 as uuidv4 } from 'uuid';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const profile = storage.getUserProfile();
    if (profile) {
      setUser(profile);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const profile = storage.getUserProfile();
    
    if (profile && profile.email === email) {
      setUser(profile);
      setIsAuthenticated(true);
      return true;
    }
    
    return false;
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    const newProfile: UserProfile = {
      id: uuidv4(),
      name,
      email,
      age: 0,
      height: 0,
      weight: 0,
      gender: 'male',
      fitnessGoal: 'stay_fit',
      equipment: [],
      isPro: false,
      createdAt: new Date(),
    };

    storage.setUserProfile(newProfile);
    setUser(newProfile);
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      const updatedProfile = { ...user, ...updates };
      storage.setUserProfile(updatedProfile);
      setUser(updatedProfile);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
