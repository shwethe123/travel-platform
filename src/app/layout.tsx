// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AuthProvider from "./AuthProvider";
import ApolloProviderWrapper from "./ApolloProviderWrapper";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TravelGo",
  description: "Find your next adventure",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <ApolloProviderWrapper> {/* Wrap with Apollo Provider */}
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </ApolloProviderWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}