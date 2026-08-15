'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { GraduationCap, Sparkles } from 'lucide-react';

export function Navbar() {
  const router = useRouter();

  const handleGuestDemo = () => {
    // Store demo session indicator in LocalStorage so the app knows we are in guest mode
    localStorage.setItem('is_demo_user', 'true');
    router.push('/dashboard');
  };

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
          <div className="p-2 bg-indigo-600 text-white rounded-lg">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span>Signature <span className="text-indigo-600">EduTech</span></span>
        </Link>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={handleGuestDemo} className="text-indigo-600 hover:bg-indigo-50">
            <Sparkles className="w-4 h-4" /> Try Guest Demo
          </Button>
          <Link href="/login">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}