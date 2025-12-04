"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/theme-provider";
import React, { ReactNode } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// reusable type
interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Provider store={store}>
        <div
          className={`${geistSans.variable} ${geistMono.variable} antialiased transition-colors duration-300`}
        >
          {children}
        </div>
      </Provider>
    </ThemeProvider>
  );
}
