// src/app/signup/page.tsx
"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // Add loading state
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true); // Start loading

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        // Automatically sign in the user after successful registration
        const result = await signIn('credentials', {
          email,
          password,
          redirect: false, // Handle redirect manually
        });
        
        if (result?.ok) {
          router.push('/'); // Redirect to homepage
        } else {
          // If auto-login fails, redirect to login page with a message
          setError("Registration successful! Please log in.");
          router.push('/login');
        }

      } else {
        // Handle registration errors (e.g., email already exists)
        const data = await res.json();
        setError(data.message || 'An error occurred during registration.');
      }
    } catch (err) {
      setError('An network error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 border rounded-lg shadow-sm">
        <h1 className="text-3xl font-bold text-center mb-6">Create an Account</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            id="name" 
            label="Full Name" 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
            disabled={loading}
          />
          <Input 
            id="email" 
            label="Email Address" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
            disabled={loading}
          />
          <Input 
            id="password" 
            label="Password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
            disabled={loading}
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing Up...' : 'Sign Up'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-red-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}