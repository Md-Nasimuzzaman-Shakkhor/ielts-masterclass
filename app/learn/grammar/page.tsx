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
  Award, 
  HelpCircle, 
  RotateCcw, 
  XCircle,
  Link2,
  GitBranch,
  Layers,
  AlertCircle
} from 'lucide-react';

interface Question {
  id: number;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

interface Module {
  id: string;
  title: string;
  category: string;
  bandTip: string;
  content: {
    rule: string;
    badExample: string;
    goodExample: string;
  };
  quiz: Question[];
}

const GRAMMAR_MODULES: Module[] = [
  {
    id: "complex-sentences",
    title: "Subordinate Clauses & Complex Sentence Structures",
    category: "Grammar Range",
    bandTip: "Examiners count sentence variety. Aim for a mix of simple, compound, and complex sentences. Avoid starting every sentence with 'The' or 'It'.",
    content: {
      rule: "To break past Band 6 in Grammar, you must use complex structures naturally. Connect independent clauses with dependent clauses using subordinating conjunctions (e.g., *although, whereas, provided that, in spite of*).",
      badExample: "Technology is developing fast. People are losing face-to-face communication skills. This creates social isolation.",
      goodExample: "Although technology is advancing at an unprecedented pace, it has inadvertently weakened face-to-face communication, thereby fostering social isolation."
    },
    quiz: [
      {
        id: 1,
        prompt: "Choose the sentence that demonstrates Band 8+ complex grammar structure:",
        options: [
          "Governments should invest in public transport because it reduces traffic jams.",
          "While investing in public transport requires substantial capital, it significantly mitigates urban congestion in the long term.",
          "Public transport is good, so governments must spend money on it to fix traffic."
        ],
        correct: "While investing in public transport requires substantial capital, it significantly mitigates urban congestion in the long term.",
        explanation: "This option uses a subordinate clause introduced by 'While' along with high-level academic vocabulary."
      },
      {
        id: 2,
        prompt: "Which conjunction best completes the sentence? '______ strict laws were introduced, plastic pollution continued to rise.'",
        options: ["Despite", "Although", "Because"],
        correct: "Although",
        explanation: "'Although' introduces a dependent clause with a subject ('strict laws') and verb ('were introduced'). 'Despite' would require a noun phrase."
      }
    ]
  },
  {
    id: "passive-voice",
    title: "Academic Passive Voice & Objectivity",
    category: "Grammar Accuracy",
    bandTip: "Task 1 Process Diagrams and Task 2 formal arguments heavily favor passive constructions to maintain an objective, formal tone.",
    content: {
      rule: "Use passive voice ($Object + to\\ be + Past\\ Participle$) to shift focus onto the action or result rather than personal opinions (e.g., 'I think companies should...').",
      badExample: "I think people should recycle plastic bottles so companies can make new products.",
      goodExample: "Plastic waste ought to be systematically recycled so that valuable materials can be reprocessed into new goods."
    },
    quiz: [
      {
        id: 3,
        prompt: "Which sentence correctly transforms active opinion into objective passive tone?",
        options: [
          "We can observe a sharp decline in agricultural output during the summer.",
          "A sharp decline in agricultural output was observed during the summer.",
          "People saw that agricultural output went down a lot in summer."
        ],
        correct: "A sharp decline in agricultural output was observed during the summer.",
        explanation: "The agent ('We/People') is removed, creating an objective, formal academic statement."
      }
    ]
  },
  {
    id: "cohesive-referencing",
    title: "Referencing & Anaphora (Avoiding Overuse of Transition Words)",
    category: "Coherence & Cohesion",
    bandTip: "Band 7+ candidates don't just spam 'Furthermore' and 'Moreover'. They use pronouns (*these, such, former/latter*) to link ideas smoothly.",
    content: {
      rule: "Avoid mechanical linkers at the start of every sentence. Instead, refer back to previously mentioned concepts using demonstratives (*these measures, such policies*) or relative pronouns (*which, where*).",
      badExample: "Air pollution is rising in cities. Furthermore, traffic is heavy. Moreover, healthcare costs are increasing.",
      goodExample: "Air pollution is rising in urban areas due to heavy traffic—a combination that has directly escalated healthcare expenditures."
    },
    quiz: [
      {
        id: 4,
        prompt: "Which sentence links ideas most naturally without mechanical transition words?",
        options: [
          "Many young people relocate to cities for employment. Furthermore, this leads to rural depopulation.",
          "Many young people relocate to cities for employment, a trend that has accelerated rural depopulation.",
          "Young people move to cities to get jobs. In addition, rural areas become empty."
        ],
        correct: "Many young people relocate to cities for employment, a trend that has accelerated rural depopulation.",
        explanation: "Using ', a trend that...' links the clause smoothly without relying on repetitive transition adverbs."
      }
    ]
  },
  {
    id: "cohesive-transition-map",
    title: "Categorized Cohesive Transition Mastery",
    category: "Coherence & Cohesion",
    bandTip: "Ensure transition signals reflect exact logical relationships. Mixing up contrast (e.g., *however*) with concession (e.g., *nevertheless*) lowers Cohesion marks.",
    content: {
      rule: "Vary your transition devices according to paragraph function: Cause/Effect (*consequently, as a result*), Contrast (*conversely, on the other hand*), or Exemplification (*for instance, a case in point is*).",
      badExample: "Studying abroad is expensive. For example, it broadens your cultural perspective.",
      goodExample: "Studying abroad incurs significant financial costs; nevertheless, the resulting cultural immersion remains invaluable."
    },
    quiz: [
      {
        id: 5,
        prompt: "Select the correct cohesive device: 'Fossil fuel reserves are rapidly diminishing; ______, investment in solar infrastructure has become urgent.'",
        options: ["conversely", "consequently", "nevertheless"],
        correct: "consequently",
        explanation: "'Consequently' correctly signals a direct result of the diminishing fuel reserves."
      }
    ]
  }
];

export default function GrammarPage() {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<{ [key: string]: boolean }>({});

  const currentModule = GRAMMAR_MODULES[activeModuleIndex];

  const handleSelectOption = (questionId: number, selected: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: selected }));
  };

  const handleCheckAnswers = (moduleId: string) => {
    setSubmittedQuiz(prev => ({ ...prev, [moduleId]: true }));
  };

  const handleResetModule = (moduleId: string) => {
    setSubmittedQuiz(prev => ({ ...prev, [moduleId]: false }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Navigation Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Link href="/learn" className="text-slate-400 hover:text-white flex items-center gap-2 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Learning Hub
        </Link>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
          <span className="text-xs font-semibold text-indigo-400 px-2">
            Module {activeModuleIndex + 1} of {GRAMMAR_MODULES.length}
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
          <GitBranch className="w-4 h-4" /> IELTS Writing & Speaking Criteria
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Grammar Range & Coherence Masterclass</h1>
        <p className="text-slate-400 text-sm">
          Master the exact grammatical structures and seamless linking strategies required for Band 7.5+ in Academic Writing & Speaking.
        </p>
      </div>

      {/* Module Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {GRAMMAR_MODULES.map((mod, idx) => {
          const isActive = idx === activeModuleIndex;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveModuleIndex(idx)}
              className={`p-3 rounded-xl border text-left text-xs font-medium transition-all flex flex-col justify-between gap-2 ${
                isActive 
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
              }`}
            >
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">{mod.category}</span>
              <span className="line-clamp-2">{mod.title}</span>
            </button>
          );
        })}
      </div>

      {/* ACTIVE LESSON CARD */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        
        {/* Module Header */}
        <div className="border-b border-slate-800 pb-4 space-y-2">
          <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            {currentModule.category}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">{currentModule.title}</h2>
        </div>

        {/* Core Concept Rule */}
        <div className="space-y-2">
          <h3 className="text-xs uppercase font-semibold text-slate-400 tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-400" /> Core Rule & Strategy
          </h3>
          <p className="text-sm text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
            {currentModule.content.rule}
          </p>
        </div>

        {/* Before vs After Comparison */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-rose-500/5 border border-rose-500/20 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> Band 6.0 Structure (Repetitive / Basic)
            </div>
            <p className="text-xs sm:text-sm text-slate-300 italic">"{currentModule.content.badExample}"</p>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" /> Band 8.0+ Advanced Structure
            </div>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">"{currentModule.content.goodExample}"</p>
          </div>
        </div>

        {/* Examiner Band Tip */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold block text-amber-200 mb-0.5">Examiner Insight:</strong>
            {currentModule.bandTip}
          </div>
        </div>

        {/* INTERACTIVE MODULE QUIZ */}
        <div className="pt-6 border-t border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-400" /> Module Knowledge Check
            </h3>
            {submittedQuiz[currentModule.id] && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleResetModule(currentModule.id)}
                className="border-slate-800 text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" /> Retry Quiz
              </Button>
            )}
          </div>

          <div className="space-y-6">
            {currentModule.quiz.map((q) => {
              const selectedOption = userAnswers[q.id];
              const isSubmitted = submittedQuiz[currentModule.id];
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

                  {/* Feedback Explanation */}
                  {isSubmitted && (
                    <div className={`p-3 rounded-lg text-xs border ${
                      isCorrect 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                    }`}>
                      <strong>{isCorrect ? 'Correct!' : 'Explanation:'}</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submittedQuiz[currentModule.id] && (
            <Button
              onClick={() => handleCheckAnswers(currentModule.id)}
              disabled={currentModule.quiz.some(q => !userAnswers[q.id])}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold py-2.5 rounded-xl"
            >
              Verify Answers
            </Button>
          )}

          {/* Bottom Pagination Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveModuleIndex(prev => Math.max(0, prev - 1))}
              disabled={activeModuleIndex === 0}
              className="border-slate-800 text-slate-300 hover:bg-slate-800"
            >
              Previous Module
            </Button>

            <Button
              size="sm"
              onClick={() => setActiveModuleIndex(prev => Math.min(GRAMMAR_MODULES.length - 1, prev + 1))}
              disabled={activeModuleIndex === GRAMMAR_MODULES.length - 1}
              className="bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              Next Module <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

        </div>

      </div>

    </div>
  );
}