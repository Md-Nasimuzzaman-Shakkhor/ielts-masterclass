'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Compass, 
  FileText, 
  GraduationCap, 
  ArrowRight
} from 'lucide-react';

export default function LearnPage() {
  const modules = [
    {
      title: 'IELTS Strategies',
      description: 'Master time-saving reading techniques, Task 2 essay templates, and Speaking Part 2 methods.',
      icon: Compass,
      color: 'amber',
      badge: '5 Core Guides',
      href: '/learn/strategies',
      actionText: 'Explore Strategies'
    },
    {
      title: 'Grammar & Cohesion',
      description: 'Practice Band 7+ complex sentences, academic passive voice, and cohesion drills with instant quizzes.',
      icon: FileText,
      color: 'emerald',
      badge: 'Interactive Drills',
      href: '/learn/grammar',
      actionText: 'Start Grammar Drills'
    },
    {
      title: 'Vocabulary Bank',
      description: 'Learn Band 7.5+ academic vocabulary in quick 5-word interactive sets with audio and context.',
      icon: GraduationCap,
      color: 'indigo',
      badge: '5-Word Sets',
      href: '/learn/vocabulary',
      actionText: 'Open Vocab Sets'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link href="/dashboard" className="text-slate-400 hover:text-white flex items-center gap-2 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          Learning Hub
        </span>
      </div>

      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white">Choose Your Focus</h1>
        <p className="text-slate-400 text-sm max-w-xl">
          Select a dedicated module below to sharpen your exam strategies, perfect your academic grammar, or build high-scoring vocabulary.
        </p>
      </div>

      {/* Module Hub Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {modules.map((mod) => {
          const IconComponent = mod.icon;
          
          return (
            <div 
              key={mod.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6 hover:border-slate-700 transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl border ${
                    mod.color === 'amber' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    mod.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                  }`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">
                    {mod.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2">
                    {mod.description}
                  </p>
                </div>
              </div>

              <Link href={mod.href}>
                <Button className="w-full bg-slate-800 hover:bg-indigo-600 text-white transition-all flex items-center justify-between group-hover:shadow-lg">
                  <span>{mod.actionText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          );
        })}
      </div>

    </div>
  );
}