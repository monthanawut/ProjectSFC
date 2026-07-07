"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useBalance } from "../context/BalanceContext";

export default function ScanPage() {
  const { deduct, balance, isLoggedIn } = useBalance();
  const router = useRouter();
  const [scanning, setScanning] = useState(true);
  const [flashOn, setFlashOn] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [paymentAmount] = useState(50);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  const handleScanFrame = useCallback(() => {
    if (!scanning || scanSuccess) return;
    setScanning(false);
    setScanSuccess(true);

    // Simulate scan delay then show result
    setTimeout(() => {
      deduct(paymentAmount);
      setShowResult(true);
    }, 800);
  }, [scanning, scanSuccess, deduct, paymentAmount]);

  const handleDone = () => {
    router.push("/");
  };

  if (!isLoggedIn) return null;

  return (
    <div className="bg-black font-work text-white overflow-hidden h-screen flex flex-col relative">
      {/* Top AppBar */}
      <header className="w-full top-0 sticky z-50 bg-black/40 backdrop-blur-md text-white border-b border-white/10 flex justify-between items-center px-4 py-2.5">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-hanken text-lg font-bold text-white">Scan to Pay</h1>
        </div>
        <button
          onClick={() => setFlashOn(!flashOn)}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors active:scale-95 cursor-pointer"
        >
          <span
            className="material-symbols-outlined"
            style={{ color: flashOn ? "#ffd700" : "#ffffff" }}
          >
            {flashOn ? "flash_off" : "flash_on"}
          </span>
        </button>
      </header>

      {/* Main Viewport / Camera Viewfinder */}
      <main className="flex-grow relative flex flex-col items-center justify-center">
        {/* Viewfinder Background */}
        <div className="absolute inset-0 bg-black z-0">
          <div
            className="w-full h-full opacity-60 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB6WurzO6v7PCgs5QmYf--qeyUgI05SyZ-Eh_pz-zIfWLFMIr_Hg2qxSnwyZ2tmw6W3RqswK320vMKFE-7O_uBqp---0_k6uKK7p0Jq-ofA1tugJ0fo9zoD1N1abfxAm66510Zp2WX-ua10PdNf9KroiQehmJ0TgPFdhkKuR0bCmvKkibr2QAI1pf-Tp-D7D8W7PqlOJR5XaXk2mVSpkkoNAZ8kP5valfjnQQ5jIyxhl_XKUef-340Q')",
            }}
          />
        </div>

        {/* Scanning UI */}
        <div className="relative z-10 flex flex-col items-center">
          <div
            onClick={handleScanFrame}
            className="relative w-[260px] h-[260px] flex items-center justify-center rounded-xl overflow-hidden cursor-pointer"
            style={{ boxShadow: "0 0 0 4000px rgba(0, 0, 0, 0.6)" }}
          >
            {/* Scan Line Animation */}
            {scanning && !scanSuccess && (
              <div
                className="absolute w-full h-0.5 z-20"
                style={{
                  background: "linear-gradient(to right, transparent, #ffd700, transparent)",
                  animation: "scan 2.5s ease-in-out infinite",
                }}
              />
            )}

            {/* Corners */}
            <div
              className="absolute top-[-4px] left-[-4px] w-8 h-8 border-4 border-l border-t rounded-tl-xl transition-all duration-300"
              style={{
                borderColor: scanSuccess ? "#4ade80" : "#ffd700",
                borderRight: "none",
                borderBottom: "none",
                boxShadow: scanSuccess ? "0 0 15px #4ade80" : "none",
              }}
            />
            <div
              className="absolute top-[-4px] right-[-4px] w-8 h-8 border-4 border-r border-t rounded-tr-xl transition-all duration-300"
              style={{
                borderColor: scanSuccess ? "#4ade80" : "#ffd700",
                borderLeft: "none",
                borderBottom: "none",
                boxShadow: scanSuccess ? "0 0 15px #4ade80" : "none",
              }}
            />
            <div
              className="absolute bottom-[-4px] left-[-4px] w-8 h-8 border-4 border-l border-b rounded-bl-xl transition-all duration-300"
              style={{
                borderColor: scanSuccess ? "#4ade80" : "#ffd700",
                borderRight: "none",
                borderTop: "none",
                boxShadow: scanSuccess ? "0 0 15px #4ade80" : "none",
              }}
            />
            <div
              className="absolute bottom-[-4px] right-[-4px] w-8 h-8 border-4 border-r border-b rounded-br-xl transition-all duration-300"
              style={{
                borderColor: scanSuccess ? "#4ade80" : "#ffd700",
                borderLeft: "none",
                borderTop: "none",
                boxShadow: scanSuccess ? "0 0 15px #4ade80" : "none",
              }}
            />

            {/* Success checkmark overlay */}
            {scanSuccess && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30 animate-pulse">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-2xl">
                  <span className="material-symbols-outlined text-white text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                </div>
              </div>
            )}
          </div>

          {!scanSuccess && (
            <p className="mt-10 text-white font-work text-xs text-center px-8 bg-black/40 py-2 rounded-full backdrop-blur-sm">
              Center the QR code within the frame
            </p>
          )}

          {scanSuccess && !showResult && (
            <p className="mt-10 text-green-400 font-work text-xs text-center px-8 bg-black/40 py-2 rounded-full backdrop-blur-sm animate-pulse">
              Processing payment...
            </p>
          )}
        </div>

        {/* Bottom Action Buttons */}
        {!scanSuccess && (
          <div className="absolute bottom-32 w-full px-4 grid grid-cols-2 gap-4 z-20">
            <button className="flex flex-col items-center justify-center gap-2 p-4 bg-black/40 backdrop-blur-md border border-white/20 rounded-xl text-white active:scale-95 transition-all hover:bg-black/60 cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ffd700]">image</span>
              </div>
              <span className="font-work text-xs font-semibold">Upload Image</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 p-4 bg-black/40 backdrop-blur-md border border-white/20 rounded-xl text-white active:scale-95 transition-all hover:bg-black/60 cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ffd700]">keyboard</span>
              </div>
              <span className="font-work text-xs font-semibold">Enter Code</span>
            </button>
          </div>
        )}
      </main>

      {/* Payment Success Result Modal */}
      {showResult && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl space-y-6 flex flex-col items-center text-center text-[#1a1c1c]">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-green-600 text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>

            <div>
              <h3 className="font-hanken text-2xl font-bold text-[#1a1c1c]">Payment Successful!</h3>
              <p className="font-work text-sm text-[#4d4732] mt-1">Your transaction has been completed.</p>
            </div>

            <div className="w-full bg-[#f3f3f3] rounded-xl p-4 space-y-3">
              <div className="flex justify-between font-work text-sm">
                <span className="text-[#4d4732]">Amount Paid</span>
                <span className="font-bold text-[#1a1c1c]">₱ {paymentAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-work text-sm">
                <span className="text-[#4d4732]">Vendor</span>
                <span className="font-bold text-[#1a1c1c]">Bento Express</span>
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
              Done
            </button>
          </div>
        </div>
      )}

      {/* Scan animation keyframes */}
      <style jsx>{`
        @keyframes scan {
          0%, 100% { top: 0; }
          50% { top: 100%; }
        }
      `}</style>
    </div>
  );
}
