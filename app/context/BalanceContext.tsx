"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface BalanceContextType {
  balance: number;
  studentId: string;
  studentName: string;
  studentImage: string;
  isLoggedIn: boolean;
  topUp: (amount: number) => void;
  deduct: (amount: number) => boolean;
  login: () => void;
  logout: () => void;
}

const BalanceContext = createContext<BalanceContextType | undefined>(undefined);

export function BalanceProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState<number>(1450.50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false); // Start logged out by default
  
  const studentId = "2023-10045-SFC";
  const studentName = "testSFC s.";
  const studentImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuDxaYd7_11MNH99IQlXCGQVkWVG5IDhXRKrKo2JoCvGBOkyZ0MpNG5e8Nk7enPdkYxT-P7bHZLASkjEjcSq5O1NhOf0xCNa2ovgc7bbBOEMY9jJ0fW6bA10H01OvFhb0fnEMUeS_o6mnrtlrFD9E9sP3wM77zFC6ZD-8la8gVYUS5xc7-S0ySavO7fu0jzCNdBT9_8QF-N7PlieFkjL-7uPFOtoOCTEucD0u393trYN5PIs_tV0D_D8";

  // Load state from localStorage on mount (for persistent demo)
  useEffect(() => {
    const savedBalance = localStorage.getItem("sfc_pay_balance");
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    }
    const savedLogin = localStorage.getItem("sfc_pay_logged_in");
    if (savedLogin === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const topUp = (amount: number) => {
    setBalance((prev) => {
      const newVal = prev + amount;
      localStorage.setItem("sfc_pay_balance", newVal.toString());
      return newVal;
    });
  };

  const deduct = (amount: number): boolean => {
    let success = false;
    setBalance((prev) => {
      if (prev >= amount) {
        const newVal = prev - amount;
        localStorage.setItem("sfc_pay_balance", newVal.toString());
        success = true;
        return newVal;
      }
      return prev;
    });
    return success;
  };

  const login = () => {
    setIsLoggedIn(true);
    localStorage.setItem("sfc_pay_logged_in", "true");
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.setItem("sfc_pay_logged_in", "false");
  };

  return (
    <BalanceContext.Provider
      value={{
        balance,
        studentId,
        studentName,
        studentImage,
        isLoggedIn,
        topUp,
        deduct,
        login,
        logout,
      }}
    >
      {children}
    </BalanceContext.Provider>
  );
}

export function useBalance() {
  const context = useContext(BalanceContext);
  if (!context) {
    throw new Error("useBalance must be used within a BalanceProvider");
  }
  return context;
}
