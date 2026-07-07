"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBalance } from "../context/BalanceContext";

export default function LoginPage() {
  const { login, isLoggedIn } = useBalance();
  const router = useRouter();
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim()) {
      setError("Please enter your Student ID.");
      return;
    }
    if (!password.trim()) {
      setError("Please enter your Password.");
      return;
    }
    
    // Simulate login success
    login();
    router.push("/");
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDKrOu-dXJ1_TFejJDNH7oJrt4OB1FwHYpSZRqgVLfADN_P1D2Pr3NUNROCkdAqt3D75Y_ur8pBGAh0fYJDI_2OJJu7UlT2VOT5MKGl0sH9Z-JtlZ9x-iu10_hrRvUIb4JZm_j_-3rfaqgNS0XCuavFbybqnTTBHKwYMDFBmLpHWMcMPzf1P0GAl-P1SKRfZLphtcHI6CO5EuJt1HCDmdFi9ULTxyEW8VGVYTIZkJqnHua0BcgxQ0AA')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-[#f9f9f9]/90"></div>
      </div>

      {/* Main Content Scroll Area */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 md:px-16 py-12">
        {/* Login Container (Bento Style) */}
        <div className="w-full max-w-lg bg-white/90 backdrop-blur-md p-6 md:p-12 rounded-xl border border-[#d0c6ab] shadow-lg flex flex-col items-center transition-all duration-300">
          
          {/* School Logo */}
          <div className="w-20 h-20 mb-6 bg-[#ffd700] rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
            <span className="material-symbols-outlined text-[#705d00] text-5xl">school</span>
          </div>
          
          {/* Headline */}
          <h1 className="font-hanken text-3xl font-bold text-[#705d00] text-center mb-1">
            Welcome Back
          </h1>
          <p className="font-work text-sm text-[#4d4732] text-center mb-8">
            Sign in to SFC Pay for the cafeteria
          </p>

          {/* Form */}
          <form className="w-full space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-[#ba1a1a] text-sm rounded-lg text-center">
                {error}
              </div>
            )}
            
            <div className="space-y-1">
              <label className="font-work text-xs font-bold text-[#1a1c1c] pl-1" htmlFor="id-field">
                Student ID / Faculty ID
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-[#4d4732]">badge</span>
                <input 
                  className="w-full pl-12 pr-4 py-3 bg-white border border-[#d0c6ab] rounded-lg focus:outline-none focus:border-[#0060ac] focus:ring-2 focus:ring-[#0060ac]/20 transition-all font-work text-sm text-[#1a1c1c]" 
                  id="id-field" 
                  placeholder="Enter your ID number" 
                  type="text"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setError("");
                  }}
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="font-work text-xs font-bold text-[#1a1c1c] pl-1" htmlFor="password-field">
                Password
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-[#4d4732]">lock</span>
                <input 
                  className="w-full pl-12 pr-4 py-3 bg-white border border-[#d0c6ab] rounded-lg focus:outline-none focus:border-[#0060ac] focus:ring-2 focus:ring-[#0060ac]/20 transition-all font-work text-sm text-[#1a1c1c]" 
                  id="password-field" 
                  placeholder="••••••••" 
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                />
              </div>
            </div>
            
            {/* Login Button */}
            <button 
              className="w-full bg-[#ffd700] hover:bg-[#ffe16d] text-[#221b00] font-hanken font-bold text-lg py-3 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer" 
              type="submit"
            >
              Login
              <span className="material-symbols-outlined">login</span>
            </button>
          </form>

          {/* Auxiliary Links */}
          <div className="mt-6 flex flex-col items-center gap-2">
            <a className="font-work text-xs font-semibold text-[#0060ac] hover:text-[#003e73] transition-colors" href="#">
              Forgot Password?
            </a>
            <p className="font-work text-xs text-[#4d4732]">
              Don't have an account?{" "}
              <a className="text-[#0060ac] font-bold hover:underline" href="#">
                Create an Account
              </a>
            </p>
          </div>
        </div>

        {/* Quick Help Section (Bento Grid) */}
        <div className="w-full max-w-4xl mt-12">
          <div className="flex items-center gap-3 mb-6 pl-1">
            <span className="w-2 h-8 bg-[#ffd700] rounded-full"></span>
            <h2 className="font-hanken text-2xl font-bold text-[#1a1c1c]">Quick Help</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Support Card */}
            <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd700] border-x border-b border-[#d0c6ab] hover:border-[#0060ac] transition-colors group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="bg-[#eeeeee] p-3 rounded-full text-[#705d00] group-hover:bg-[#ffd700] transition-colors">
                  <span className="material-symbols-outlined text-3xl">support_agent</span>
                </div>
                <div>
                  <h3 className="font-hanken text-lg font-bold text-[#1a1c1c] mb-1">Support</h3>
                  <p className="font-work text-sm text-[#4d4732] mb-4">
                    Need help with your account or a recent transaction? Our team is available 24/7.
                  </p>
                  <span className="text-[#0060ac] font-work text-sm font-semibold flex items-center gap-1">
                    Contact Team <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            </div>
            
            {/* Campus Guide Card */}
            <div className="bg-white p-6 rounded-xl border-t-4 border-[#ffd700] border-x border-b border-[#d0c6ab] hover:border-[#0060ac] transition-colors group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="bg-[#eeeeee] p-3 rounded-full text-[#705d00] group-hover:bg-[#ffd700] transition-colors">
                  <span className="material-symbols-outlined text-3xl">map</span>
                </div>
                <div>
                  <h3 className="font-hanken text-lg font-bold text-[#1a1c1c] mb-1">Campus Guide</h3>
                  <p className="font-work text-sm text-[#4d4732] mb-4">
                    New to the cafeteria system? Explore how SFC Pay works and locate refill points.
                  </p>
                  <span className="text-[#0060ac] font-work text-sm font-semibold flex items-center gap-1">
                    View Guide <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-6 px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[#4d4732] text-xs bg-[#eeeeee]/50 border-t border-[#d0c6ab]/30">
        <p>© 2024 SFC Pay - Educational Financial Systems</p>
        <div className="flex gap-4">
          <a className="hover:text-[#0060ac] transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-[#0060ac] transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-[#0060ac] transition-colors" href="#">Feedback</a>
        </div>
      </footer>
    </div>
  );
}
