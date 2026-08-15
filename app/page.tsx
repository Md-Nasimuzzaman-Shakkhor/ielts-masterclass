import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, BookOpen, Target, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium border border-indigo-500/20 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-indigo-400" /> 
          <span>Built for Final Semester IELTS Aspirants</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Master the IELTS Exam with{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Structured Guidance
          </span>
        </h1>
        
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          No paywalls. Practice grammar, vocabulary, strategies, and full modules with a step-by-step 30-day preparation roadmap.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25">
              Start Your Prep Free <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-white">
              Explore Demo Mode
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-slate-800">
        <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-slate-700 transition-colors">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl w-fit border border-indigo-500/20">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">30-Day Master Plan</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Daily bite-sized tasks tailored for busy final-year students preparing for foreign master's degrees.
          </p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-slate-700 transition-colors">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit border border-emerald-500/20">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Core Learning System</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            In-depth strategies, grammar rules, and dynamic academic vocabulary drills with progress tracking.
          </p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-slate-700 transition-colors">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl w-fit border border-amber-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Zero Friction</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Try guest demo instantly without sign up, or link your account to save your study streak forever.
          </p>
        </div>
      </div>
    </div>
  );
}