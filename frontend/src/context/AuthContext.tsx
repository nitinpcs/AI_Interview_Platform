"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import ApiService from "@/services/api";

export interface User {
  id?: string;
  name: string;
  email: string;
  skills?: string[];
  resumeText?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<string>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  resendOtp: (email: string, purpose: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (email: string, otp: string, newPass: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    try {
      const profile = await ApiService.get<User>("/api/user/profile");
      setUser(profile);
      localStorage.setItem("user", JSON.stringify(profile));
    } catch (e) {
      console.error("Failed to load profile", e);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("accessToken");
      const storedUser = localStorage.getItem("user");
      
      if (token) {
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
        await refreshProfile();
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await ApiService.post("/api/auth/login", { email, password });
      localStorage.setItem("accessToken", res.accessToken);
      localStorage.setItem("refreshToken", res.refreshToken);
      await refreshProfile();
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<string> => {
    return ApiService.post("/api/auth/register", { name, email, password });
  };

  const verifyOtp = async (email: string, otp: string) => {
    await ApiService.post(`/api/auth/verify-otp`, null, {
      params: { email, otp }
    });
  };

  const resendOtp = async (email: string, purpose: string) => {
    await ApiService.post(`/api/auth/resend-otp`, null, {
      params: { email, purpose }
    });
  };

  const forgotPassword = async (email: string) => {
    await ApiService.post(`/api/auth/forgot-password`, null, {
      params: { email }
    });
  };

  const resetPassword = async (email: string, otp: string, newPass: string) => {
    await ApiService.post(`/api/auth/reset-password`, null, {
      params: { email, otp, newPassword: newPass }
    });
  };

  const logout = () => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      try {
        // Retrieve email or id to trigger backend logout
        if (user && user.id) {
          ApiService.post("/api/auth/logout", null, { params: { userId: user.id } });
        }
      } catch (e) {
        console.error("Logout error in backend", e);
      }
    }
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        verifyOtp,
        resendOtp,
        forgotPassword,
        resetPassword,
        logout,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
