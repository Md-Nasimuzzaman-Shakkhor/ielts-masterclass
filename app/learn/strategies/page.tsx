'use client'

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  ChevronRight, 
  RotateCcw, 
  XCircle,
  Clock,
  Target,
  FileText,
  Headphones,
  Mic,
  PenTool,
  Compass,
  Zap,
  HelpCircle
} from 'lucide-react';

interface Question {
  id: number;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

interface StrategyModule {
  id: string;
  section: "Listening" | "Reading" | "Writing" | "Speaking";
  title: string;
  timeTarget: string;
  coreFramework: string;
  commonTraps: string[];
  goldenRules: string[];
  quiz: Question[];
}

const STRATEGY_MODULES: StrategyModule[] = [
  {
    id: "listening-distractors",
    section: "Listening",
    title: "Navigating Distractors & Speed Pre-reading",
    timeTarget: "30-60s pre-reading time per section",
    coreFramework: "The 3-Step Pre-read Strategy: 1) Underline key nouns/verbs, 2) Predict the word class (number, name, verb, noun), 3) Listen for synonyms, not exact matches.",
    commonTraps: [
      "Self-correction: Speakers often change their minds ('We'll meet at 3... oh wait, let's make it 4').",
      "Exact word matches: The audio usually uses paraphrases; exact matches are often traps."
    ],
    goldenRules: [
      "Never look up while listening; keep your pen on the current question.",
      "Check word limits strictly (e.g., NO MORE THAN TWO WORDS)."
    ],
    quiz: [
      {
        id: 1,
        prompt: "A speaker says: 'The workshop was initially planned for July, but due to delays, we moved it to August.' What is the answer for workshop date?",
        options: ["July", "August", "Both July and August"],
        correct: "August",
        explanation: "'Initially planned' was a distractor. The actual event takes place in August."
      }
    ]
  },
  {
    id: "reading-time-split",
    section: "Reading",
    title: "Skim, Scan & The 15-20-25 Time Rule",
    timeTarget: "Passage 1: 15m | Passage 2: 20m | Passage 3: 25m",
    coreFramework: "The Dual-Pass Method: Read passage headings/first sentences first (Skim), then locate target keywords in questions (Scan). Answer details in chunks rather than reading line-by-line.",
    commonTraps: [
      "Not Given vs. False: NOT GIVEN means information is missing or unverified, NOT that it contradicts the text.",
      "Spending >90 seconds on a single question in Passage 1."
    ],
    goldenRules: [
      "Transfer answers directly to the answer sheet as you go (Paper test).",
      "True/False/Not Given questions almost always follow chronological order in the text."
    ],
    quiz: [
      {
        id: 2,
        prompt: "The passage states: 'Many experts believe electric cars will reduce pollution.' The question states: 'Electric cars are proven to eliminate all urban pollution.' Is this:",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        correct: "FALSE",
        explanation: "'Believe will reduce' directly contradicts 'proven to eliminate all'."
      }
    ]
  },
  {
    id: "writing-task2-structure",
    section: "Writing",
    title: "Task 2 Master Structure & Paragraphing",
    timeTarget: "40 minutes (5m Plan + 30m Write + 5m Review)",
    coreFramework: "4-Paragraph Blueprint: 1) Intro (Paraphrase prompt + Thesis statement), 2) Body 1 (Idea + Explanation + Example), 3) Body 2 (Idea + Explanation + Impact), 4) Conclusion (Restate thesis + Final thought).",
    commonTraps: [
      "Listing 3-4 points without extending any of them (destroys Task Achievement).",
      "Using overly complex 'vocabulary words' incorrectly in place of precise academic terms."
    ],
    goldenRules: [
      "Spend at least 5 full minutes planning your main ideas before writing.",
      "Ensure every body paragraph has ONE clear central topic sentence."
    ],
    quiz: [
      {
        id: 3,
        prompt: "What is the primary role of a Thesis Statement in Task 2?",
        options: [
          "To summarize the entire background of the topic.",
          "To clearly state your position and main arguments in the introduction.",
          "To list all examples you will use in the essay."
        ],
        correct: "To clearly state your position and main arguments in the introduction.",
        explanation: "A clear thesis statement in the intro is required for a Band 7+ in Task Achievement."
      }
    ]
  },
  {
    id: "speaking-part2-ppf",
    section: "Speaking",
    title: "Part 2 Cue Card: The PPF (Past, Present, Future) Strategy",
    timeTarget: "1 minute prep | 2 minutes continuous speech",
    coreFramework: "If you run out of things to say on your cue card topic, use the PPF structure: Talk about how this topic applied in your Past, how it stands in the Present, and your expectations for the Future.",
    commonTraps: [
      "Stopping after 60 seconds because you finished reading the bullet points on the card.",
      "Memorizing full scripts—examiners easily spot unnatural intonation and penalize Fluency."
    ],
    goldenRules: [
      "Use the 1-minute prep time to write down key transition words and idioms, not full sentences.",
      "Keep speaking until the examiner physically interrupts you."
    ],
    quiz: [
      {
        id: 4,
        prompt: "What should you do if you run out of cue card bullet points before 2 minutes are up?",
        options: [
          "Stop and tell the examiner you are done.",
          "Extend your answer using the Past-Present-Future perspective or personal reflection.",
          "Repeat the exact same points with simpler vocabulary."
        ],
        correct: "Extend your answer using the Past-Present-Future perspective or personal reflection.",
        explanation: "Expanding using PPF or personal commentary demonstrates fluency and keeps your speech natural."
      }
    ]
  }
];

export default function StrategiesPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<{ [key: string]: boolean }>({});

  const currentMod = STRATEGY_MODULES[activeIdx];

  const handleSelectOption = (qId: number, selected: string) => {
    setUserAnswers(prev => ({ ...prev, [qId]: selected }));
  };

  const handleCheckAnswers = (modId: string) => {
    setSubmittedQuiz(prev => ({ ...prev, [modId]: true }));
  };

  const handleReset = (modId: string) => {
    setSubmittedQuiz(prev => ({ ...prev, [modId]: false }));
  };

  const getSectionIcon = (section: string) => {
    switch (section) {
      case 'Listening': return <Headphones className="w-4 h-4 text-sky-400" />;
      case 'Reading': return <FileText className="w-4 h-4 text-emerald-400" />;
      case 'Writing': return <PenTool className="w-4 h-4 text-purple-400" />;
      case 'Speaking': return <Mic className="w-4 h-4 text-amber-400" />;
      default: return <Compass className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Link href="/learn" className="text-slate-400 hover:text-white flex items-center gap-2 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Learning Hub
        </Link>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
          <span className="text-xs font-semibold text-indigo-400 px-2">
            Strategy {activeIdx + 1} of {STRATEGY_MODULES.length}
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
          <Zap className="w-4 h-4" /> Exam Day Execution Tactics
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">IELTS Test-Taking Strategies</h1>
        <p className="text-slate-400 text-sm">
          Proven time-management blueprints, trap-avoidance techniques, and response frameworks for every section of the test.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {STRATEGY_MODULES.map((mod, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveIdx(idx)}
              className={`p-3 rounded-xl border text-left text-xs font-medium transition-all flex flex-col justify-between gap-2 ${
                isActive 
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
              }`}
            >
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                {getSectionIcon(mod.section)} {mod.section}
              </span>
              <span className="line-clamp-2">{mod.title}</span>
            </button>
          );
        })}
      </div>

      {/* MAIN CONTENT CARD */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        
        {/* Module Header */}
        <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {getSectionIcon(currentMod.section)}
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{currentMod.section} Strategy</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">{currentMod.title}</h2>
          </div>
          <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-indigo-300 self-start sm:self-auto">
            <Clock className="w-3.5 h-3.5 text-indigo-400" /> {currentMod.timeTarget}
          </div>
        </div>

        {/* Core Strategy Blueprint */}
        <div className="space-y-2">
          <h3 className="text-xs uppercase font-semibold text-slate-400 tracking-wider flex items-center gap-1.5">
            <Target className="w-4 h-4 text-indigo-400" /> Core Execution Blueprint
          </h3>
          <p className="text-sm text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800 font-medium">
            {currentMod.coreFramework}
          </p>
        </div>

        {/* Traps vs Golden Rules Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          
          {/* Common Traps */}
          <div className="bg-rose-500/5 border border-rose-500/20 p-4 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> Common Examiner Traps
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {currentMod.commonTraps.map((trap, tIdx) => (
                <li key={tIdx} className="flex items-start gap-2">
                  <span className="text-rose-400 shrink-0">•</span>
                  <span>{trap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Golden Rules */}
          <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" /> High-Scorer Golden Rules
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {currentMod.goldenRules.map((rule, rIdx) => (
                <li key={rIdx} className="flex items-start gap-2">
                  <span className="text-emerald-400 shrink-0">✓</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* KNOWLEDGE CHECK QUIZ */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-400" /> Scenario Application Check
            </h3>
            {submittedQuiz[currentMod.id] && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReset(currentMod.id)}
                className="border-slate-800 text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" /> Retry
              </Button>
            )}
          </div>

          <div className="space-y-4">
            {currentMod.quiz.map((q) => {
              const selectedOption = userAnswers[q.id];
              const isSubmitted = submittedQuiz[currentMod.id];
              const isCorrect = selectedOption === q.correct;

              return (
                <div key={q.id} className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                  <p className="text-sm text-slate-200 font-medium">{q.prompt}</p>

                  <div className="grid gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isOptionSelected = selectedOption === opt;
                      let btnStyle = "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700";

                      if (isSubmitted) {
                        if (opt === q.correct) {
                          btnStyle = "border-emerald-500/50 bg-emerald-500/10 text-emerald-300 font-medium";
                        } else if (isOptionSelected && !isCorrect) {
                          btnStyle = "border-rose-500/50 bg-rose-500/10 text-rose-300";
                        }
                      } else if (isOptionSelected) {
                        btnStyle = "border-indigo-500 bg-indigo-600/20 text-indigo-300 font-medium";
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={isSubmitted}
                          onClick={() => handleSelectOption(q.id, opt)}
                          className={`p-3 rounded-lg border text-xs sm:text-sm text-left transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isSubmitted && opt === q.correct && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <div className={`p-3 rounded-lg text-xs border ${
                      isCorrect 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                    }`}>
                      <strong>{isCorrect ? 'Correct Technique!' : 'Strategic Tip:'}</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submittedQuiz[currentMod.id] && (
            <Button
              onClick={() => handleCheckAnswers(currentMod.id)}
              disabled={currentMod.quiz.some(q => !userAnswers[q.id])}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold py-2.5 rounded-xl"
            >
              Verify Strategy Choice
            </Button>
          )}

          {/* Bottom Pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveIdx(prev => Math.max(0, prev - 1))}
              disabled={activeIdx === 0}
              className="border-slate-800 text-slate-300 hover:bg-slate-800"
            >
              Previous Strategy
            </Button>

            <Button
              size="sm"
              onClick={() => setActiveIdx(prev => Math.min(STRATEGY_MODULES.length - 1, prev + 1))}
              disabled={activeIdx === STRATEGY_MODULES.length - 1}
              className="bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              Next Strategy <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

        </div>

      </div>

    </div>
  );
}