'use client'

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';
import { 
  BookOpen, 
  Sparkles, 
  Award, 
  Flame,
  ArrowRight,
  GraduationCap,
  Compass,
  FileText
} from 'lucide-react';

export default function DashboardPage() {
  const [isDemo, setIsDemo] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        setUserEmail(session.user.email ?? 'Student');
        setIsDemo(false);
      } else {
        const demoMode = localStorage.getItem('is_demo_user');
        if (demoMode === 'true') {
          setIsDemo(true);
        }
      }
      setLoading(false);
    }

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Guest Mode Banner */}
      {isDemo && (
        <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">You are viewing Guest Demo Mode</h4>
              <p className="text-xs text-slate-400">Create an account to save your study streak and progress forever.</p>
            </div>
          </div>
          <Link href="/signup">
            <Button variant="primary" size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white whitespace-nowrap">
              Create Free Account
            </Button>
          </Link>
        </div>
      )}

      {/* Header Stats Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Welcome back, <span className="text-indigo-400">{isDemo ? 'Guest Scholar' : userEmail?.split('@')[0]}</span>! 👋
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Target Goal: Band 7.5+ in Academic IELTS
          </p>
        </div>

        {/* Quick Stats Badges */}
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-3">
            <Flame className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-xs text-slate-400">Current Streak</p>
              <p className="text-sm font-bold text-white">1 Day 🔥</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-3">
            <Award className="w-5 h-5 text-indigo-400" />
            <div>
              <p className="text-xs text-slate-400">Overall Progress</p>
              <p className="text-sm font-bold text-white">Interactive Modules</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Learning Section */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/20 to-slate-900 border border-indigo-500/30 p-8 rounded-3xl space-y-6">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Core Learning Hub
          </span>
          <h2 className="text-3xl font-extrabold text-white">Master IELTS at Your Own Pace</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Choose your focus area today: study examiner strategies, master grammar structures, or practice 5-word vocabulary sets.
          </p>
        </div>

        <Link href="/learn" className="inline-block">
          <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/20">
            Enter Learning Hub <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </div>

      {/* Direct Feature Access */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" /> Quick Access Modules
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Strategies Card */}
          <Link href="/learn?tab=strategies" className="block group">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3 group-hover:border-indigo-500/50 transition-colors h-full">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl w-fit border border-amber-500/20">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">IELTS Strategies</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Step-by-step breakdowns for Reading skimming, Writing Task 1/2 structures, and Speaking criteria.
              </p>
            </div>
          </Link>

          {/* Grammar Card */}
          <Link href="/learn?tab=grammar" className="block group">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3 group-hover:border-indigo-500/50 transition-colors h-full">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit border border-emerald-500/20">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">Grammar & Cohesion</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Master complex sentences, passive transformations, and cohesive devices required for Band 7+.
              </p>
            </div>
          </Link>

          {/* Vocabulary Card */}
          <Link href="/vocabulary" className="block group">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3 group-hover:border-indigo-500/50 transition-colors h-full">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl w-fit border border-indigo-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">Academic Vocabulary</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Bite-sized 5-word sets categorized by Band 7+ topics with audio pronunciation and tips.
              </p>
            </div>
          </Link>

        </div>
      </div>

    </div>
  );
}