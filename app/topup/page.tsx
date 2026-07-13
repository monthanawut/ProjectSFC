"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBalance } from "../context/BalanceContext";

const quickAmounts = [
  { label: "Small", value: 50 },
  { label: "Daily", value: 100 },
  { label: "Standard", value: 500 },
  { label: "Pro", value: 1000 },
];

export default function TopupPage() {
  const { topUp, balance, studentId, studentName, isLoggedIn } = useBalance();
  const router = useRouter();
  const [amount, setAmount] = useState("100");
  const [selectedQuick, setSelectedQuick] = useState(100);
  const [paymentMethod, setPaymentMethod] = useState("promptpay");
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  const handleQuickSelect = (value: number) => {
    setSelectedQuick(value);
    setAmount(value.toString());
  };

  const handleConfirm = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    topUp(numAmount);
    setShowSuccess(true);
  };

  const handleDone = () => {
    setShowSuccess(false);
    router.push("/");
  };

  if (!isLoggedIn) return null;

  return (
    <div className="font-work text-[#1a1c1c] bg-[#f9f9f9] min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-white z-50 border-b border-[#d0c6ab] flex justify-between items-center px-4 py-2.5 shadow-sm">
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
          onClick={() => router.push("/")}
          className="material-symbols-outlined text-[#705d00] p-2 hover:bg-[#e8e8e8] transition-colors rounded-full active:scale-95 cursor-pointer"
        >
          close
        </button>
      </header>

      <main className="px-4 pt-6 max-w-2xl mx-auto">
        {/* Balance Section */}
        <section className="mb-8">
          <div className="relative overflow-hidden rounded-xl bg-[#0060ac] p-6 text-white shadow-lg">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#ffd700] opacity-20 rounded-full blur-3xl"></div>
            <p className="font-work text-xs uppercase opacity-80 mb-1 font-semibold tracking-wider">
              Current Balance
            </p>
            <h1 className="font-hanken text-4xl font-extrabold flex items-baseline gap-1">
              <span className="text-lg font-bold opacity-70">₱</span>
              <span>
                {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </h1>
            <div className="mt-4 flex gap-2">
              <div className="bg-white/10 px-3 py-1 rounded-full flex items-center gap-1 text-xs">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified
                </span>
                <span className="font-work text-xs font-semibold">Verified Student</span>
              </div>
            </div>
          </div>
        </section>

        {/* Top-up Amount Section */}
        <section className="mb-8">
          <h2 className="font-hanken text-lg font-bold mb-4">Top-up Amount</h2>

          {/* Quick Selection Bento Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {quickAmounts.map((item) => (
              <button
                key={item.value}
                onClick={() => handleQuickSelect(item.value)}
                className={`group border-2 border-[#ffd700] transition-all py-4 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 ${
                  selectedQuick === item.value
                    ? "bg-[#ffd700]"
                    : "bg-white hover:bg-[#ffd700]/30"
                }`}
              >
                <span className="font-work text-[10px] text-[#705d00] opacity-60 uppercase font-bold tracking-wider">
                  {item.label}
                </span>
                <span className="font-hanken text-xl font-bold text-[#705d00]">
                  {item.value.toLocaleString()}
                </span>
              </button>
            ))}
          </div>

          {/* Custom Amount Input */}
          <div className="relative">
            <label className="block font-work text-xs font-bold mb-1 text-[#4d4732]">
              Custom Amount
            </label>
            <div className="flex items-center border-2 border-[#d0c6ab] focus-within:border-[#0060ac] transition-all rounded-xl overflow-hidden bg-white px-4">
              <span className="font-hanken text-xl text-[#705d00] mr-2 font-bold">₱</span>
              <input
                className="w-full py-3 border-none focus:ring-0 focus:outline-none font-hanken text-xl bg-transparent text-[#1a1c1c]"
                placeholder="0.00"
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setSelectedQuick(0);
                }}
              />
            </div>
          </div>
        </section>

        {/* Payment Method List */}
        <section className="mb-8">
          <h2 className="font-hanken text-lg font-bold mb-4">Payment Method</h2>
          <div className="space-y-3">
            {/* PromptPay */}
            <label className="flex items-center gap-4 p-4 bg-white border border-[#d0c6ab] rounded-xl cursor-pointer hover:bg-[#f3f3f3] transition-colors group">
              <input
                checked={paymentMethod === "promptpay"}
                onChange={() => setPaymentMethod("promptpay")}
                className="w-5 h-5 accent-[#0060ac]"
                name="payment"
                type="radio"
              />
              <div className="w-12 h-12 flex items-center justify-center bg-[#eeeeee] rounded-lg overflow-hidden">
                <img
                  className="w-8 h-8 object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1Ps9GvmwL8topuCHe6fMM0QvEBc4CeNwJ89f9Sq-42bNQMvhNm1cGNUU5ER0pTlvGXvWi4uCUyewzVTovt9ZW8Tq51n9iETeKI-BmwodylM8WsAdIT5MmInPMrsny6EvfNlCPWGEfzB2kdp9YJJhABUBhLgxs70pGonDQ1eNTr_LD2b0hvHBo7ahZz53n0IxcAAoQhMF7969T1o_RXaxJLC2U9L6RtI_O8QZsF_0bqnzTHpDZKwWo"
                  alt="PromptPay"
                />
              </div>
              <div className="flex-1">
                <p className="font-work text-sm font-bold">PromptPay</p>
                <p className="font-work text-xs text-[#4d4732]">Instant bank transfer via QR</p>
              </div>
              <span className="material-symbols-outlined text-[#0060ac] opacity-0 group-hover:opacity-100 transition-opacity">
                arrow_forward_ios
              </span>
            </label>

            {/* Mobile Banking */}
            <label className="flex items-center gap-4 p-4 bg-white border border-[#d0c6ab] rounded-xl cursor-pointer hover:bg-[#f3f3f3] transition-colors group">
              <input
                checked={paymentMethod === "mobile"}
                onChange={() => setPaymentMethod("mobile")}
                className="w-5 h-5 accent-[#0060ac]"
                name="payment"
                type="radio"
              />
              <div className="w-12 h-12 flex items-center justify-center bg-[#d4e3ff] rounded-lg text-[#0060ac]">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  account_balance
                </span>
              </div>
              <div className="flex-1">
                <p className="font-work text-sm font-bold">Mobile Banking</p>
                <p className="font-work text-xs text-[#4d4732]">SCB, KBank, BBL, and more</p>
              </div>
              <span className="material-symbols-outlined text-[#0060ac] opacity-0 group-hover:opacity-100 transition-opacity">
                arrow_forward_ios
              </span>
            </label>

            {/* Cash */}
            <label className="flex items-center gap-4 p-4 bg-white border border-[#d0c6ab] rounded-xl cursor-pointer hover:bg-[#f3f3f3] transition-colors group">
              <input
                checked={paymentMethod === "cash"}
                onChange={() => setPaymentMethod("cash")}
                className="w-5 h-5 accent-[#0060ac]"
                name="payment"
                type="radio"
              />
              <div className="w-12 h-12 flex items-center justify-center bg-[#d4e3ff] rounded-lg text-[#0060ac]">
                <span className="material-symbols-outlined text-[28px]">payments</span>
              </div>
              <div className="flex-1">
                <p className="font-work text-sm font-bold">Cash</p>
                <p className="font-work text-xs text-[#4d4732]">Service counter &amp; Kiosk</p>
              </div>
              <span className="material-symbols-outlined text-[#0060ac] opacity-0 group-hover:opacity-100 transition-opacity">
                arrow_forward_ios
              </span>
            </label>
          </div>
        </section>

        {/* Primary Action */}
        <div className="fixed bottom-[96px] left-0 w-full px-4 md:static md:px-0 z-40">
          <button
            onClick={handleConfirm}
            className="w-full bg-[#ffd700] hover:bg-[#ffe16d] py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span className="font-hanken text-lg text-[#705d00] font-bold">Confirm Top-up</span>
            <span className="material-symbols-outlined bg-white text-[#705d00] rounded-full p-1 group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 w-full z-40 bg-[#eeeeee] shadow-lg rounded-t-xl px-4 pb-4 pt-2 flex justify-around items-center border-t border-[#d0c6ab]/20">
        {/* Home */}
        <a onClick={() => router.push("/")} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">home</span>
        </a>
        {/* Balance (Active) */}
        <a className="flex flex-col items-center justify-center bg-[#ffd700] text-[#221b00] rounded-full p-2.5 transition-transform duration-200 active:scale-110 cursor-pointer">
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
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
        {/* Profile */}
        <a onClick={() => router.push("/profile")} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">person</span>
        </a>
      </nav>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl space-y-6 flex flex-col items-center text-center text-[#1a1c1c]">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <span
                className="material-symbols-outlined text-green-600 text-5xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
            </div>

            <div>
              <h3 className="font-hanken text-2xl font-bold text-[#1a1c1c]">Top-up Successful!</h3>
              <p className="font-work text-sm text-[#4d4732] mt-1">Your balance has been updated.</p>
            </div>

            <div className="w-full bg-[#f3f3f3] rounded-xl p-4 space-y-3">
              <div className="flex justify-between font-work text-sm">
                <span className="text-[#4d4732]">Amount Added</span>
                <span className="font-bold text-[#1a1c1c]">
                  ₱ {parseFloat(amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between font-work text-sm">
                <span className="text-[#4d4732]">Method</span>
                <span className="font-bold text-[#1a1c1c] capitalize">{paymentMethod}</span>
              </div>
              <div className="border-t border-[#d0c6ab] pt-3 flex justify-between font-work text-sm">
                <span className="text-[#4d4732]">New Balance</span>
                <span className="font-bold text-green-700">
                  ₱ {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full bg-[#ffd700] hover:bg-[#ffe16d] text-[#221b00] font-hanken font-bold text-lg py-3 rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
