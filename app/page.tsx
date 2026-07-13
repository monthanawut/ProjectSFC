"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useBalance } from "./context/BalanceContext";

export default function DashboardPage() {
  const { balance, studentId, studentName, studentImage, isLoggedIn, logout } = useBalance();
  const router = useRouter();
  const [qrAmount, setQrAmount] = useState("");
  const [showQrModal, setShowQrModal] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const generateQR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qrAmount || parseFloat(qrAmount) <= 0) return;
    setShowQrModal(true);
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
        <div className="flex items-center gap-3">
          <button 
            onClick={handleLogout}
            className="text-[#4d4732] hover:text-[#ba1a1a] hover:bg-[#e8e8e8] transition-colors p-2 rounded-full flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-4 pt-6 max-w-2xl mx-auto space-y-6">
        
        {/* Balance Card */}
        <section className="relative overflow-hidden rounded-xl bg-[#ffd700] p-6 shadow-md border-t-4 border-[#705d00]">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <span className="material-symbols-outlined text-9xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance_wallet
            </span>
          </div>
          <div className="relative z-10">
            <p className="font-work text-xs font-semibold text-[#705e00] uppercase tracking-widest mb-1 opacity-90">
              Available Balance
            </p>
            <h2 className="font-hanken text-4xl font-extrabold text-[#221b00] flex items-baseline">
              <span className="text-xl font-bold opacity-80 mr-1">₱</span>
              {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <div className="mt-8 flex justify-between items-end">
              <div className="space-y-0.5">
                <p className="font-work text-[10px] text-[#705e00] opacity-80 uppercase tracking-wider font-bold">
                  Student ID
                </p>
                <p className="font-work text-sm font-bold text-[#221b00]">
                  {studentId}
                </p>
              </div>
              <span className="material-symbols-outlined text-[#705e00] opacity-40 text-2xl">
                contactless
              </span>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="flex gap-4">
          <button 
            onClick={() => router.push("/topup")}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#0060ac] hover:bg-[#003e73] text-white font-work font-semibold py-3 rounded-lg hover:opacity-90 active:scale-95 transition-all shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined">add_circle</span>
            Top-up
          </button>
          <button 
            onClick={() => router.push("/scan")}
            className="flex-1 flex items-center justify-center gap-1.5 border border-[#0060ac] text-[#0060ac] hover:bg-[#d4e3ff] font-work font-semibold py-3 rounded-lg active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">history</span>
            Activity
          </button>
        </section>

        {/* Receive Money / QR Section */}
        <section className="bg-white rounded-xl border border-[#d0c6ab] p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0060ac]">payments</span>
            <h3 className="font-hanken text-lg font-bold text-[#1a1c1c]">Receive Money</h3>
          </div>
          <form onSubmit={generateQR} className="space-y-4">
            <div className="space-y-1">
              <label className="font-work text-xs font-bold text-[#4d4732] block ml-1">Enter Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[#4d4732]">₱</span>
                <input 
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#d0c6ab] rounded-lg focus:outline-none focus:border-[#0060ac] focus:ring-2 focus:ring-[#0060ac]/20 transition-all font-work text-lg" 
                  placeholder="0.00" 
                  type="number"
                  step="0.01"
                  max="10000"
                  value={qrAmount}
                  onChange={(e) => setQrAmount(e.target.value)}
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#ffd700] hover:bg-[#ffe16d] text-[#221b00] font-hanken font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-sm hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined">qr_code</span>
              Generate QR Code
            </button>
          </form>
        </section>

        {/* Favorite Stalls */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-hanken text-lg font-bold text-[#1a1c1c]">Favorite Stalls</h3>
            <button className="text-[#0060ac] font-work text-sm font-semibold hover:underline">See All</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
            {/* Stall 1 */}
            <div className="min-w-[160px] bg-white rounded-xl border border-[#d0c6ab] p-4 flex flex-col items-center text-center space-y-2 hover:border-[#0060ac] transition-colors cursor-pointer group">
              <div className="w-14 h-14 rounded-full bg-[#d4e3ff] flex items-center justify-center text-[#0060ac] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">restaurant</span>
              </div>
              <span className="font-work text-sm font-bold text-[#1a1c1c]">Bento Express</span>
              <span className="text-[10px] font-semibold text-[#0060ac] bg-[#d4e3ff] px-2 py-0.5 rounded-full">Japanese</span>
            </div>
            {/* Stall 2 */}
            <div className="min-w-[160px] bg-white rounded-xl border border-[#d0c6ab] p-4 flex flex-col items-center text-center space-y-2 hover:border-[#0060ac] transition-colors cursor-pointer group">
              <div className="w-14 h-14 rounded-full bg-[#d4e3ff] flex items-center justify-center text-[#0060ac] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">coffee</span>
              </div>
              <span className="font-work text-sm font-bold text-[#1a1c1c]">Brew &amp; Co.</span>
              <span className="text-[10px] font-semibold text-[#0060ac] bg-[#d4e3ff] px-2 py-0.5 rounded-full">Beverages</span>
            </div>
            {/* Stall 3 */}
            <div className="min-w-[160px] bg-white rounded-xl border border-[#d0c6ab] p-4 flex flex-col items-center text-center space-y-2 opacity-60">
              <div className="w-14 h-14 rounded-full bg-[#eeeeee] flex items-center justify-center text-[#4d4732]">
                <span className="material-symbols-outlined text-3xl">bakery_dining</span>
              </div>
              <span className="font-work text-sm font-bold text-[#1a1c1c]">Daily Bread</span>
              <span className="text-[10px] font-semibold text-[#4d4732] bg-[#eeeeee] px-2 py-0.5 rounded-full">Bakery</span>
            </div>
          </div>
        </section>

        {/* Dynamic Promo Banner */}
        <section className="rounded-xl overflow-hidden h-32 relative group cursor-pointer shadow-sm">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCtFs_d_2p7ajUN_ca0WMp-csbW8FJ-8H1esB7prpcmEo1SAXXFynD6nVEpkv8Wg1h24hRIVlbC07Raq9ZIr6ETqPIzdMH_O57dFhboXWDlWBKN9mMBL66c6X2ZkNpPOZLhjb1ImotVkDDQHqt-4c8mqIJep6BRwNxJ0xkhDmDbZm2JPBW4XQtnsveyr86MIaIRegXBxws_r1kApq1G7tOmcfIrbugDUqC2xtAD2TzJVKmCq5YLduet')" 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center px-6 text-white">
            <span className="font-work text-xs uppercase text-[#ffe16d] font-bold tracking-wider mb-0.5">Special Offer</span>
            <p className="font-hanken text-lg font-bold">Get 10% off at the cafeteria!</p>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 w-full z-40 bg-[#eeeeee] shadow-lg rounded-t-xl px-4 pb-4 pt-2 flex justify-around items-center border-t border-[#d0c6ab]/20">
        {/* Home (Active) */}
        <a className="flex flex-col items-center justify-center bg-[#ffd700] text-[#221b00] rounded-full p-2.5 transition-transform duration-200 active:scale-110 cursor-pointer">
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
        </a>
        {/* Balance */}
        <a onClick={() => router.push("/topup")} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
        </a>
        {/* Central Scan Button (Enhanced) */}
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
        <a onClick={() => setShowQrModal(true)} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">qr_code</span>
        </a>
        {/* Settings/Profile */}
        <a onClick={() => router.push("/profile")} className="flex flex-col items-center justify-center text-[#4d4732] p-2 hover:bg-[#e2e2e2] rounded-xl transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-2xl">person</span>
        </a>
      </nav>

      {/* QR Code Modal (Simulated) */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm border border-[#d0c6ab] shadow-2xl space-y-6 flex flex-col items-center text-center">
            <div className="w-full flex justify-between items-center">
              <h3 className="font-hanken text-lg font-bold text-[#705d00]">My QR Code</h3>
              <button 
                onClick={() => {
                  setShowQrModal(false);
                  setQrAmount("");
                }} 
                className="text-[#4d4732] hover:bg-[#eeeeee] p-1 rounded-full flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="bg-[#f3f3f3] p-4 rounded-xl border border-[#d0c6ab]/50">
              {/* Simulated QR Code Graphic */}
              <div className="w-48 h-48 bg-white border border-[#1a1c1c] flex items-center justify-center relative shadow-inner">
                {/* QR Finder patterns */}
                <div className="absolute top-2 left-2 w-10 h-10 border-4 border-black"></div>
                <div className="absolute top-2 right-2 w-10 h-10 border-4 border-black"></div>
                <div className="absolute bottom-2 left-2 w-10 h-10 border-4 border-black"></div>
                
                {/* QR Dummy code data block */}
                <div className="w-32 h-32 border border-[#d0c6ab]/50 flex flex-wrap p-2 gap-1.5 justify-center content-center">
                  {Array.from({ length: 49 }).map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`w-3.5 h-3.5 rounded-sm ${
                        (idx * 7 + 3) % 5 === 0 || (idx + 2) % 3 === 0 ? "bg-black" : "bg-transparent"
                      }`}
                    ></div>
                  ))}
                </div>
                
                {/* Logo overlay in center */}
                <div className="absolute w-8 h-8 bg-[#002f56] border border-white flex items-center justify-center rounded-md shadow-md overflow-hidden p-0.5">
                  <img 
                    className="w-full h-full object-contain" 
                    src="/SFC.png"
                    alt="Logo"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <p className="font-work text-xs text-[#4d4732] uppercase tracking-wider font-semibold">
                Amount to Receive
              </p>
              <h4 className="font-hanken text-2xl font-bold text-[#1a1c1c]">
                ₱ {qrAmount ? parseFloat(qrAmount).toFixed(2) : "0.00"}
              </h4>
              <p className="font-work text-[10px] text-[#4d4732] italic">
                Show this QR code to the cashier or payer to scan
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
