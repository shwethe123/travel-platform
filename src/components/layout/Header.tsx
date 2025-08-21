// src/components/layout/Header.tsx
"use client"; // This component now uses hooks, so it must be a client component
import React from 'react';
import Link from 'next/link';
import { useSession, signOut } from "next-auth/react"; // Import session hooks

const Header = () => {
  const { data: session, status } = useSession(); // Get session data

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-red-500">
          TravelGo
        </Link>

        <div className="hidden md:flex items-center space-x-6 font-semibold text-gray-600">
          <Link href="/" className="hover:text-red-500 transition-colors">Stays</Link>
          <Link href="/rent-a-car" className="hover:text-red-500 transition-colors">Rent a Car</Link>
          <Link href="/jobs" className="hover:text-red-500 transition-colors">Jobs</Link>
        </div>

        {/* Right Side - User Menu (Conditional Rendering) */}
        <div className="flex items-center space-x-4">
          {status === 'loading' ? (
            <div className="h-8 w-20 bg-gray-200 rounded animate-pulse"></div>
          ) : session ? (
            <>
              <p className="hidden md:inline">{session.user?.email}</p>
              <button
                onClick={() => signOut()}
                className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="font-semibold text-gray-600 hover:text-red-500"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;