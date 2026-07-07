import type { Metadata } from "next";
import "./globals.css";
import { BalanceProvider } from "./context/BalanceContext";

export const metadata: Metadata = {
  title: "SFC Pay - University Cafeteria.",
  description: "Simulated Cafeteria Payment System for SFC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased light">
      <head>
        {/* Load Google Fonts & Material Symbols */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&family=Work+Sans:wght@400;600&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#f9f9f9] text-[#1a1c1c]">
        <BalanceProvider>
          {children}
        </BalanceProvider>
      </body>
    </html>
  );
}
