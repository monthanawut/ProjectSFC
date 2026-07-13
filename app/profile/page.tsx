"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useBalance } from "../context/BalanceContext";

export default function ProfilePage() {
  const { balance, studentId, studentName, studentImage, isLoggedIn, logout } = useBalance();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!isLoggedIn) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f9f9f9]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#705d00] mx-auto"></div>
          <p className="font-work text-sm text-[#4d4732]">Verifying access, please wait...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-work text-[#1a1c1c] pb-32 bg-[#f9f9f9] min-h-screen">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-40 bg-white border-b border-[#d0c6ab] flex justify-between items-center px-4 py-2.5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#d0c6ab] bg-[#002f56] p-0.5 flex items-center justify-center">
            <img 
              className="w-full h-full object-contain" 
              src="/SFC.png"
              alt="SFC Pay Logo"
            />
          </div>
          <div>
            <h1 className="font-hanken text-lg font-bold text-[#705d00] leading-tight">SFC Pay</h1>
            <p className="font-work text-xs text-[#4d4732] -mt-0.5">{studentName}</p>
          </div>
        </div>
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="text-[#4d4732] hover:text-[#ba1a1a] hover:bg-[#e8e8e8] transition-colors p-2 rounded-full flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">logout</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="px-4 pt-6 max-w-2xl mx-auto space-y-6">

        {/* Profile Header Card */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#002f56] to-[#003e73] p-6 shadow-lg">
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5"></div>
          <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-white/5"></div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#ffd700] shadow-lg bg-[#d4e3ff] flex items-center justify-center">
                <span className="material-symbols-outlined text-[#0060ac] text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
              </div>
              {/* Online badge */}
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-[#4caf50] border-2 border-white rounded-full"></div>
            </div>

            {/* Name & ID */}
            <div className="space-y-1">
              <h2 className="font-hanken text-2xl font-bold text-white">{studentName}</h2>
              <p className="font-work text-sm text-[#a4c9ff] flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-sm">badge</span>
                {studentId}
              </p>
            </div>

            {/* Balance Chip */}
            <div className="bg-[#ffd700] px-5 py-2 rounded-full shadow-md">
              <p className="font-hanken text-lg font-bold text-[#221b00] flex items-center gap-1">
                <span className="text-sm font-bold opacity-80">₱</span>
                {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl border border-[#d0c6ab] p-4 flex flex-col items-center text-center space-y-1 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#d4e3ff] flex items-center justify-center text-[#0060ac]">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <span className="font-hanken text-xl font-bold text-[#1a1c1c]">24</span>
            <span className="font-work text-[10px] text-[#4d4732] uppercase tracking-wider font-semibold">Transactions</span>
          </div>
          <div className="bg-white rounded-xl border border-[#d0c6ab] p-4 flex flex-col items-center text-center space-y-1 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#ffe16d]/30 flex items-center justify-center text-[#705d00]">
              <span className="material-symbols-outlined">savings</span>
            </div>
            <span className="font-hanken text-xl font-bold text-[#1a1c1c]">₱520</span>
            <span className="font-work text-[10px] text-[#4d4732] uppercase tracking-wider font-semibold">This Month</span>
          </div>
          <div className="bg-white rounded-xl border border-[#d0c6ab] p-4 flex flex-col items-center text-center space-y-1 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#4caf50]/10 flex items-center justify-center text-[#2e7d32]">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <span className="font-hanken text-xl font-bold text-[#1a1c1c]">3</span>
            <span className="font-work text-[10px] text-[#4d4732] uppercase tracking-wider font-semibold">Top-ups</span>
          </div>
        </section>

        {/* Account Information */}
        <section className="bg-white rounded-xl border border-[#d0c6ab] overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 bg-[#f3f3f3] border-b border-[#d0c6ab]">
            <h3 className="font-hanken text-base font-bold text-[#1a1c1c] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0060ac] text-xl">person</span>
              Account Information
            </h3>
          </div>
          <div className="divide-y divide-[#eeeeee]">
            <div className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">badge</span>
                <div>
                  <p className="font-work text-xs text-[#4d4732]">Student ID</p>
                  <p className="font-work text-sm font-semibold text-[#1a1c1c]">{studentId}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">mail</span>
                <div>
                  <p className="font-work text-xs text-[#4d4732]">Email</p>
                  <p className="font-work text-sm font-semibold text-[#1a1c1c]">testsfc@sfc.edu.ph</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">school</span>
                <div>
                  <p className="font-work text-xs text-[#4d4732]">Department</p>
                  <p className="font-work text-sm font-semibold text-[#1a1c1c]">College of Computer Studies</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">calendar_month</span>
                <div>
                  <p className="font-work text-xs text-[#4d4732]">Member Since</p>
                  <p className="font-work text-sm font-semibold text-[#1a1c1c]">August 2023</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </div>
          </div>
        </section>

        {/* Settings & Preferences */}
        <section className="bg-white rounded-xl border border-[#d0c6ab] overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 bg-[#f3f3f3] border-b border-[#d0c6ab]">
            <h3 className="font-hanken text-base font-bold text-[#1a1c1c] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0060ac] text-xl">settings</span>
              Settings
            </h3>
          </div>
          <div className="divide-y divide-[#eeeeee]">
            <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#f9f9f9] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">notifications</span>
                <span className="font-work text-sm font-semibold text-[#1a1c1c]">Notifications</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-work text-xs text-[#4caf50] bg-[#4caf50]/10 px-2 py-0.5 rounded-full font-semibold">On</span>
                <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#f9f9f9] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">lock</span>
                <span className="font-work text-sm font-semibold text-[#1a1c1c]">Change Password</span>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#f9f9f9] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">security</span>
                <span className="font-work text-sm font-semibold text-[#1a1c1c]">Privacy & Security</span>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#f9f9f9] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#4d4732] text-xl">help</span>
                <span className="font-work text-sm font-semibold text-[#1a1c1c]">Help & Support</span>
              </div>
              <span className="material-symbols-outlined text-[#d0c6ab] text-xl">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Logout Button */}
        <section>
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center justify-center gap-2 bg-white border border-[#ba1a1a]/30 text-[#ba1a1a] font-hanken font-bold py-3.5 rounded-xl hover:bg-[#ffdad6] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
          >
            <span className="material-symbols-outlined">logout</span>
            Sign Out
          </button>
        </section>

        {/* App Version */}
        <div className="text-center pb-4">
          <p className="font-work text-[10px] text-[#4d4732]/50 uppercase tracking-widest">SFC Pay v1.0.0</p>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 w-full z-40 bg-[#eeeeee] shadow-lg rounded-t-xl px-4 pb-4 pt-2 flex justify-around items-center border-t border-[#d0c6ab]/20">
        {/* Home */}
        <a onClick={() => router.push("/")} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">home</span>
        </a>
        {/* Balance */}
        <a onClick={() => router.push("/topup")} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
        </a>
        {/* Central Scan Button */}
        <div className="relative -top-6">
          <button
            onClick={() => router.push("/scan")}
            className="w-16 h-16 bg-[#705d00] hover:bg-[#e9c400] text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 cursor-pointer border-4 border-white"
          >
            <span className="material-symbols-outlined text-3xl font-bold">qr_code_scanner</span>
          </button>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-work text-[10px] font-bold text-[#4d4732]">Scan</span>
        </div>
        {/* QR Code */}
        <a className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">qr_code</span>
        </a>
        {/* Profile (Active) */}
        <a className="flex flex-col items-center justify-center bg-[#ffd700] text-[#221b00] rounded-full p-2.5 transition-transform duration-200 active:scale-110 cursor-pointer">
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
        </a>
      </nav>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm border border-[#d0c6ab] shadow-2xl space-y-5 text-center">
            <div className="w-16 h-16 bg-[#ffdad6] rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[#ba1a1a] text-3xl">logout</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-hanken text-xl font-bold text-[#1a1c1c]">Sign Out?</h3>
              <p className="font-work text-sm text-[#4d4732]">Are you sure you want to sign out of your account?</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 border border-[#d0c6ab] text-[#4d4732] font-hanken font-bold py-2.5 rounded-lg hover:bg-[#eeeeee] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-[#ba1a1a] text-white font-hanken font-bold py-2.5 rounded-lg hover:bg-[#93000a] transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
