'use client'

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Check, 
  Volume2, 
  Sparkles, 
  BookMarked, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2,
  Award,
  HelpCircle,
  RotateCcw,
  XCircle
} from 'lucide-react';

// Band 7.5+ High-Frequency IELTS Academic Vocabulary Bank (100 Words)
const ALL_VOCAB = [
  // Set 1
  { id: 1, word: "Ubiquitous", pos: "adjective", phonetic: "/juːˈbɪk.wə.təs/", definition: "Present, appearing, or found everywhere.", example: "Smartphones have become ubiquitous in modern higher education.", bandTip: "Use in Writing Task 2 instead of simple words like 'common'.", correctAnswer: "Found everywhere", quizOptions: ["Found everywhere", "Very rare", "Harmful to nature", "Difficult to understand"] },
  { id: 2, word: "Profound", pos: "adjective", phonetic: "/prəˈfaʊnd/", definition: "Very great or intense; having deep insight.", example: "AI has had a profound impact on research methodology.", bandTip: "Pairs well with 'impact' or 'influence'.", correctAnswer: "Deep or intense", quizOptions: ["Shallow or basic", "Deep or intense", "Temporary", "Extremely dangerous"] },
  { id: 3, word: "Mitigate", pos: "verb", phonetic: "/ˈmɪt.ɪ.ɡeɪt/", definition: "Make less severe, serious, or painful.", example: "Policies are needed to mitigate economic inequality.", bandTip: "Band 8 substitute for 'reduce' or 'lessen'.", correctAnswer: "Lessen or reduce", quizOptions: ["Make worse", "Ignore completely", "Lessen or reduce", "Accelerate growth"] },
  { id: 4, word: "Pragmatic", pos: "adjective", phonetic: "/præɡˈmæt.ɪk/", definition: "Dealing with things sensibly and realistically.", example: "We need a pragmatic approach to university admissions.", bandTip: "Great for Task 2 problem/solution essays.", correctAnswer: "Realistic and sensible", quizOptions: ["Realistic and sensible", "Theoretical only", "Aggressive", "Unpredictable"] },
  { id: 5, word: "Exacerbate", pos: "verb", phonetic: "/ɪɡˈzæs.ər.beɪt/", definition: "Make a problem, bad situation, or negative feeling worse.", example: "Traffic congestion exacerbates urban pollution.", bandTip: "Strong opposite of 'mitigate'.", correctAnswer: "Make worse", quizOptions: ["Solve a problem", "Make worse", "Measure accurately", "Delay action"] },

  // Set 2
  { id: 6, word: "Compelling", pos: "adjective", phonetic: "/kəmˈpel.ɪŋ/", definition: "Evoking interest, attention, or admiration powerfully.", example: "The researcher presented a compelling argument for reform.", bandTip: "Use in Speaking Part 3 when discussing persuasive ideas.", correctAnswer: "Powerful and convincing", quizOptions: ["Weak and boring", "Powerful and convincing", "Confusing", "Expensive"] },
  { id: 7, word: "Disparity", pos: "noun", phonetic: "/dɪˈspær.ə.ti/", definition: "A great difference or imbalance.", example: "There is a clear disparity between urban and rural funding.", bandTip: "High-level replacement for 'difference' or 'gap'.", correctAnswer: "Great difference/gap", quizOptions: ["Similarity", "Equal division", "Great difference/gap", "Agreement"] },
  { id: 8, word: "Foster", pos: "verb", phonetic: "/ˈfɒs.tər/", definition: "Encourage or promote the development of something.", example: "Universities should foster critical thinking skills.", bandTip: "Great alternative to 'help' or 'encourage'.", correctAnswer: "Encourage / promote", quizOptions: ["Encourage / promote", "Prevent or block", "Destroy", "Analyze"] },
  { id: 9, word: "Paramount", pos: "adjective", phonetic: "/ˈpær.ə.maʊnt/", definition: "More important than anything else; supreme.", example: "Student safety remains of paramount importance.", bandTip: "Use in introductions: 'It is of paramount importance that...'", correctAnswer: "Of supreme importance", quizOptions: ["Minor importance", "Of supreme importance", "Optional", "Historical"] },
  { id: 10, word: "Substantial", pos: "adjective", phonetic: "/səbˈstæn.ʃəl/", definition: "Of considerable importance, size, or worth.", example: "A substantial amount of budget was allocated to research.", bandTip: "Ideal for Academic Writing Task 1 chart descriptions.", correctAnswer: "Considerable/large", quizOptions: ["Very small", "Considerable/large", "Unclear", "Negative"] },

  // Set 3
  { id: 11, word: "Advocate", pos: "verb", phonetic: "/ˈæd.və.keɪt/", definition: "Publicly recommend or support a cause or policy.", example: "Many experts advocate for renewable energy subsidies.", bandTip: "Use instead of 'support' in Task 2 opinion essays.", correctAnswer: "Publicly support", quizOptions: ["Oppose strongly", "Publicly support", "Investigate", "Delay decision"] },
  { id: 12, word: "Detrimental", pos: "adjective", phonetic: "/ˌdet.rɪˈmen.təl/", definition: "Tending to cause harm or damage.", example: "Excessive screen time has detrimental effects on sleep.", bandTip: "Band 8 alternative to 'bad' or 'harmful'.", correctAnswer: "Harmful or damaging", quizOptions: ["Beneficial", "Harmful or damaging", "Complicated", "Necessary"] },
  { id: 13, word: "Feasible", pos: "adjective", phonetic: "/ˈfiː.zə.bəl/", definition: "Possible to do easily or conveniently.", example: "Constructing high-speed railways is economically feasible.", bandTip: "Use when evaluating solutions in Writing Task 2.", correctAnswer: "Possible / doable", quizOptions: ["Impossible", "Possible / doable", "Dangerous", "Unlikely"] },
  { id: 14, word: "Inevitable", pos: "adjective", phonetic: "/ɪnˈev.ɪ.tə.bəl/", definition: "Certain to happen; unavoidable.", example: "Urban growth is an inevitable outcome of industrialization.", bandTip: "Replaces 'bound to happen'.", correctAnswer: "Unavoidable / certain", quizOptions: ["Preventable", "Unavoidable / certain", "Rare", "Accidental"] },
  { id: 15, word: "Prevalent", pos: "adjective", phonetic: "/ˈprev.əl.ənt/", definition: "Widespread in a particular area or at a particular time.", example: "Sedentary lifestyles are prevalent in modern cities.", bandTip: "Great synonym for 'widespread'.", correctAnswer: "Widespread", quizOptions: ["Rare", "Widespread", "Temporary", "Secret"] },

  // Set 4
  { id: 16, word: "Alleviate", pos: "verb", phonetic: "/əˈliː.vi.eɪt/", definition: "Make suffering, deficiency, or a problem less severe.", example: "New roads helped alleviate urban congestion.", bandTip: "Synonym for 'mitigate' or 'ease'.", correctAnswer: "Ease or relieve", quizOptions: ["Increase", "Ease or relieve", "Ignore", "Create"] },
  { id: 17, word: "Cognitive", pos: "adjective", phonetic: "/ˈkɒɡ.nə.tɪv/", definition: "Relating to cognition or mental processes of knowledge.", example: "Puzzles stimulate cognitive development in children.", bandTip: "Essential for education and psychology topics.", correctAnswer: "Mental / intellectual", quizOptions: ["Physical", "Mental / intellectual", "Emotional only", "Social"] },
  { id: 18, word: "Imperative", pos: "adjective", phonetic: "/ɪmˈper.ə.tɪv/", definition: "Of vital importance; crucial.", example: "It is imperative to address climate change immediately.", bandTip: "Use for strong recommendations: 'It is imperative that...'", correctAnswer: "Vital / crucial", quizOptions: ["Optional", "Vital / crucial", "Irrelevant", "Secondary"] },
  { id: 19, word: "Plausible", pos: "adjective", phonetic: "/ˈplɔː.zə.bəl/", definition: "Seeming reasonable or probable.", example: "Scientists offered a plausible explanation for the phenomenon.", bandTip: "Use instead of 'believable' or 'credible'.", correctAnswer: "Reasonable / believable", quizOptions: ["Unbelievable", "Reasonable / believable", "False", "Complicated"] },
  { id: 20, word: "Unprecedented", pos: "adjective", phonetic: "/ʌnˈpres.ɪ.den.tɪd/", definition: "Never done or known before.", example: "The region experienced an unprecedented surge in tourism.", bandTip: "Ideal for describing dramatic changes in Task 1 & Task 2.", correctAnswer: "Never seen before", quizOptions: ["Commonplace", "Never seen before", "Historical", "Expected"] },

  // Set 5
  { id: 21, word: "Disseminate", pos: "verb", phonetic: "/dɪˈsem.ɪ.neɪt/", definition: "Spread information or knowledge widely.", example: "The internet allows researchers to disseminate findings quickly.", bandTip: "Band 8 synonym for 'spread' or 'distribute'.", correctAnswer: "Spread widely", quizOptions: ["Hide", "Spread widely", "Collect", "Delete"] },
  { id: 22, word: "Efficacy", pos: "noun", phonetic: "/ˈef.ɪ.kə.si/", definition: "The ability to produce a desired or intended result.", example: "Clinical trials verified the efficacy of the new vaccine.", bandTip: "Academic noun replacement for 'effectiveness'.", correctAnswer: "Effectiveness", quizOptions: ["Failure", "Effectiveness", "Cost", "Speed"] },
  { id: 23, word: "Empirical", pos: "adjective", phonetic: "/ɪmˈpɪr.ɪ.kəl/", definition: "Based on observation or experience rather than theory.", example: "The study provides empirical evidence of climate warming.", bandTip: "Essential word for Academic writing and research contexts.", correctAnswer: "Based on evidence", quizOptions: ["Theoretical only", "Based on evidence", "Guessed", "Imaginary"] },
  { id: 24, word: "Holistic", pos: "adjective", phonetic: "/həˈlɪs.tɪk/", definition: "Characterized by comprehension of the parts as intimately interconnected.", example: "Educators favor a holistic approach to child development.", bandTip: "Use when discussing comprehensive solutions.", correctAnswer: "Comprehensive / whole", quizOptions: ["Partial", "Comprehensive / whole", "Narrow", "Strict"] },
  { id: 25, word: "Intrinsic", pos: "adjective", phonetic: "/ɪnˈtrɪn.zɪk/", definition: "Belonging naturally; essential.", example: "Curiosity is an intrinsic part of human nature.", bandTip: "Pairs well with 'value', 'motivation', or 'quality'.", correctAnswer: "Inherent / natural", quizOptions: ["External", "Inherent / natural", "Temporary", "Artificial"] },

  // Set 6
  { id: 26, word: "Coherent", pos: "adjective", phonetic: "/kəʊˈhɪə.rənt/", definition: "Logical and consistent in structure or thought.", example: "The candidate presented a coherent argument.", bandTip: "Crucial term for IELTS Coherence & Cohesion.", correctAnswer: "Logical and clear", quizOptions: ["Confusing", "Logical and clear", "Lengthy", "Emotional"] },
  { id: 27, word: "Divergent", pos: "adjective", phonetic: "/daɪˈvɜː.dʒənt/", definition: "Tending to be different or develop in different directions.", example: "Experts hold divergent opinions on economic recovery.", bandTip: "Great alternative to 'different' or 'conflicting'.", correctAnswer: "Differing / branching", quizOptions: ["Identical", "Differing / branching", "Similar", "Parallel"] },
  { id: 28, word: "Exemplary", pos: "adjective", phonetic: "/ɪɡˈzem.plər.i/", definition: "Serving as a desirable model; representing the best.", example: "The school was praised for its exemplary discipline.", bandTip: "Use instead of 'excellent' or 'outstanding'.", correctAnswer: "Model / excellent", quizOptions: ["Poor", "Model / excellent", "Average", "Unacceptable"] },
  { id: 29, word: "Integral", pos: "adjective", phonetic: "/ˈɪn.tɪ.ɡrəl/", definition: "Necessary to make a whole complete; essential.", example: "Practical training is an integral part of the curriculum.", bandTip: "Higher-level synonym for 'important' or 'essential'.", correctAnswer: "Essential / core", quizOptions: ["Optional", "Essential / core", "Extra", "Minor"] },
  { id: 30, word: "Lucrative", pos: "adjective", phonetic: "/ˈluː.krə.tɪv/", definition: "Producing a great deal of profit.", example: "E-commerce has proved to be a lucrative business model.", bandTip: "Great for economic, career, and business essay topics.", correctAnswer: "Highly profitable", quizOptions: ["Unprofitable", "Highly profitable", "Risky", "Loss-making"] },

  // Set 7
  { id: 31, word: "Autonomous", pos: "adjective", phonetic: "/ɔːˈtɒn.ə.məs/", definition: "Having the freedom to act independently.", example: "Universities should remain autonomous academic institutions.", bandTip: "Use when discussing self-governance or technology.", correctAnswer: "Independent", quizOptions: ["Dependent", "Independent", "Controlled", "Regulated"] },
  { id: 32, word: "Conducive", pos: "adjective", phonetic: "/kənˈdʒuː.sɪv/", definition: "Making a certain situation or outcome likely or possible.", example: "Quiet environments are conducive to deep studying.", bandTip: "Follow with 'to': 'conducive to learning'.", correctAnswer: "Favorable / helpful", quizOptions: ["Harmful", "Favorable / helpful", "Irrelevant", "Hostile"] },
  { id: 33, word: "Exhaustive", pos: "adjective", phonetic: "/ɪɡˈzɔː.stɪv/", definition: "Including all elements or aspects; fully comprehensive.", example: "The committee conducted an exhaustive study on pollution.", bandTip: "Different from 'exhausted'; means thoroughly detailed.", correctAnswer: "Thorough / complete", quizOptions: ["Tired", "Thorough / complete", "Incomplete", "Brief"] },
  { id: 34, word: "Manifest", pos: "verb", phonetic: "/ˈmæn.ɪ.fest/", definition: "Demonstrate or display a quality or feeling clearly.", example: "Stress can manifest in physical symptoms.", bandTip: "Academic replacement for 'show' or 'appear'.", correctAnswer: "Show clearly", quizOptions: ["Hide", "Show clearly", "Destroy", "Deny"] },
  { id: 35, word: "Nurture", pos: "verb", phonetic: "/ˈnɜː.tʃər/", definition: "Cared for and encouraged to grow or develop.", example: "Parents must nurture creativity in young children.", bandTip: "Essential for nature vs nurture essay debates.", correctAnswer: "Foster / care for", quizOptions: ["Neglect", "Foster / care for", "Hinder", "Ignore"] },

  // Set 8
  { id: 36, word: "Pivotal", pos: "adjective", phonetic: "/ˈpɪv.ə.təl/", definition: "Of crucial importance in relation to the development or success of something.", example: "Education plays a pivotal role in poverty reduction.", bandTip: "Collocates with 'role': 'play a pivotal role'.", correctAnswer: "Crucial / central", quizOptions: ["Unimportant", "Crucial / central", "Side note", "Optional"] },
  { id: 37, word: "Prerequisite", pos: "noun", phonetic: "/priːˈrek.wɪ.zɪt/", definition: "A thing that is required as a prior condition for something else.", example: "A degree is a prerequisite for entering this profession.", bandTip: "Great for education and employment essay topics.", correctAnswer: "Required condition", quizOptions: ["Optional extra", "Required condition", "Final step", "Bonus"] },
  { id: 38, word: "Redundant", pos: "adjective", phonetic: "/rɪˈdʌn.dənt/", definition: "No longer needed or useful; superfluous.", example: "Automation has rendered many manual tasks redundant.", bandTip: "Use in technology and labor market essays.", correctAnswer: "No longer needed", quizOptions: ["Essential", "No longer needed", "Active", "Important"] },
  { id: 39, word: "Scrutinize", pos: "verb", phonetic: "/ˈskruː.tɪ.naɪz/", definition: "Examine or inspect closely and thoroughly.", example: "Journalists must scrutinize public spending policies.", bandTip: "Band 8 alternative to 'check' or 'examine'.", correctAnswer: "Examine closely", quizOptions: ["Glance at", "Examine closely", "Ignore", "Approve blindly"] },
  { id: 40, word: "Sustained", pos: "adjective", phonetic: "/səˈsteɪnd/", definition: "Continuing for an extended period without interruption.", example: "Economic growth requires sustained investment in infrastructure.", bandTip: "Use for discussing long-term success.", correctAnswer: "Continuous / ongoing", quizOptions: ["Brief", "Continuous / ongoing", "Temporary", "Intermittent"] },

  // Set 9
  { id: 41, word: "Ambiguous", pos: "adjective", phonetic: "/æmˈbɪɡ.ju.əs/", definition: "Open to more than one interpretation; not clear.", example: "The law’s wording remains ambiguous and confusing.", bandTip: "Opposite of 'explicit' or 'clear'.", correctAnswer: "Unclear / double-meaning", quizOptions: ["Crystal clear", "Unclear / double-meaning", "Strict", "Simple"] },
  { id: 42, word: "Bolster", pos: "verb", phonetic: "/ˈbəʊl.stər/", definition: "Support or strengthen; prop up.", example: "New evidence helped bolster the researcher’s thesis.", bandTip: "Great synonym for 'strengthen' or 'reinforce'.", correctAnswer: "Strengthen / support", quizOptions: ["Weaken", "Strengthen / support", "Destroy", "Cancel"] },
  { id: 43, word: "Consolidation", pos: "noun", phonetic: "/kənˌsɒl.ɪˈdeɪ.ʃən/", definition: "The action of combining things into a single stronger whole.", example: "The consolidation of public services improved efficiency.", bandTip: "Use when describing combining resources or power.", correctAnswer: "Combining / strengthening", quizOptions: ["Splitting apart", "Combining / strengthening", "Reduction", "Removal"] },
  { id: 44, word: "Detriment", pos: "noun", phonetic: "/ˈdet.rɪ.mənt/", definition: "The state of being harmed or damaged.", example: "Working overtime without rest is to the detriment of health.", bandTip: "Phrase: 'to the detriment of'.", correctAnswer: "Harm or damage", quizOptions: ["Benefit", "Harm or damage", "Growth", "Advancement"] },
  { id: 45, word: "Elucidate", pos: "verb", phonetic: "/iˈluː.sɪ.deɪt/", definition: "Make something clear; explain.", example: "The report serves to elucidate complex economic trends.", bandTip: "Band 8 replacement for 'explain' or 'clarify'.", correctAnswer: "Clarify / explain", quizOptions: ["Confuse", "Clarify / explain", "Hide", "Complicate"] },

  // Set 10
  { id: 46, word: "Fluctuate", pos: "verb", phonetic: "/ˈflʌk.tʃu.eɪt/", definition: "Rise and fall irregularly in number or amount.", example: "Fuel prices fluctuate wildly depending on global supply.", bandTip: "Must-know verb for Writing Task 1 academic charts.", correctAnswer: "Rise and fall", quizOptions: ["Remain steady", "Rise and fall", "Drop continuously", "Increase constantly"] },
  { id: 47, word: "Gravity", pos: "noun", phonetic: "/ˈɡræv.ə.ti/", definition: "Extreme importance or seriousness.", example: "Politicians must understand the gravity of the crisis.", bandTip: "Academic noun for 'seriousness'.", correctAnswer: "Seriousness / severity", quizOptions: ["Lightness", "Seriousness / severity", "Speed", "Frequency"] },
  { id: 48, word: "Hierarchy", pos: "noun", phonetic: "/ˈhaɪə.rɑː.ki/", definition: "A system in which members are ranked according to relative status.", example: "Corporate hierarchies can slow down decision-making.", bandTip: "Use in workplace and organizational essays.", correctAnswer: "Ranked structure", quizOptions: ["Random group", "Ranked structure", "Equal status", "Disorder"] },
  { id: 49, word: "Impediment", pos: "noun", phonetic: "/ɪmˈped.ɪ.mənt/", definition: "A hindrance or obstruction in doing something.", example: "Lack of funding is a major impediment to research.", bandTip: "Synonym for 'obstacle' or 'barrier'.", correctAnswer: "Obstacle / barrier", quizOptions: ["Advantage", "Obstacle / barrier", "Solution", "Help"] },
  { id: 50, word: "Juxtapose", pos: "verb", phonetic: "/ˌdʒʌk.stəˈpəʊz/", definition: "Place or deal with close together for contrasting effect.", example: "The essay juxtaposes traditional values with modern trends.", bandTip: "Band 8 term for comparing contrasting ideas.", correctAnswer: "Place side-by-side to contrast", quizOptions: ["Separate far apart", "Place side-by-side to contrast", "Combine permanently", "Ignore differences"] },

  // Set 11
  { id: 51, word: "Kinetic", pos: "adjective", phonetic: "/kɪˈnet.ɪk/", definition: "Relating to or resulting from motion.", example: "Wind turbines convert kinetic energy into electricity.", bandTip: "Great for science and technology topics.", correctAnswer: "Relating to motion", quizOptions: ["Static", "Relating to motion", "Chemical", "Potential"] },
  { id: 52, word: "Latent", pos: "adjective", phonetic: "/ˈleɪ.tənt/", definition: "Existing but not yet developed or manifest; hidden.", example: "Many students possess latent talents waiting to be discovered.", bandTip: "Synonym for 'hidden' or 'dormant'.", correctAnswer: "Hidden / undeveloped", quizOptions: ["Obvious", "Hidden / undeveloped", "Active", "Visible"] },
  { id: 53, word: "Meticulous", pos: "adjective", phonetic: "/məˈtɪk.jə.ləs/", definition: "Showing great attention to detail; very careful and precise.", example: "The laboratory carried out meticulous testing.", bandTip: "Use instead of 'careful' or 'detailed'.", correctAnswer: "Precise and careful", quizOptions: ["Careless", "Precise and careful", "Fast", "Rough"] },
  { id: 54, word: "Neglegate", pos: "verb", phonetic: "/ˈneɡ.lɪ.ɡeɪt/", definition: "Make ineffective or invalidate.", example: "The new evidence negates the previous hypothesis.", bandTip: "Strong academic word for 'cancel out' or 'disprove'.", correctAnswer: "Invalidate / cancel out", quizOptions: ["Confirm", "Invalidate / cancel out", "Support", "Prove"] },
  { id: 55, word: "Oversight", pos: "noun", phonetic: "/ˈəʊ.və.saɪt/", definition: "Regulatory supervision, or an unintentional failure to notice something.", example: "Independent oversight is required to prevent financial fraud.", bandTip: "Dual meaning: supervision OR accidental mistake.", correctAnswer: "Supervision / management", quizOptions: ["Ignorance", "Supervision / management", "Creation", "Completion"] },

  // Set 12
  { id: 56, word: "Pervasive", pos: "adjective", phonetic: "/pəˈveɪ.sɪv/", definition: "Spreading widely throughout an area or a group of people.", example: "Corruption has a pervasive influence on economic stability.", bandTip: "Great substitute for 'widespread' in negative contexts.", correctAnswer: "Spreading everywhere", quizOptions: ["Isolated", "Spreading everywhere", "Rare", "Beneficial"] },
  { id: 57, word: "Qualitative", pos: "adjective", phonetic: "/ˈkwɒl.ɪ.tə.tɪv/", definition: "Relating to, measuring, or measured by quality rather than quantity.", example: "Researchers gathered qualitative feedback through interviews.", bandTip: "Essential academic distinction from 'quantitative'.", correctAnswer: "Quality-based", quizOptions: ["Number-based", "Quality-based", "Cheap", "Inaccurate"] },
  { id: 58, word: "Repercussion", pos: "noun", phonetic: "/ˌriː.pəˈkʌʃ.ən/", definition: "An unintended consequence occurring after an event.", example: "Environmental damage has severe economic repercussions.", bandTip: "High-level replacement for 'consequence' or 'result'.", correctAnswer: "Consequence / impact", quizOptions: ["Cause", "Consequence / impact", "Origin", "Solution"] },
  { id: 59, word: "Stagnant", pos: "adjective", phonetic: "/ˈstæɡ.nənt/", definition: "Showing no activity, development, or progress.", example: "Wages remained stagnant despite rising inflation.", bandTip: "Great for economics and Task 1 trend descriptions.", correctAnswer: "Inactive / motionless", quizOptions: ["Rapidly growing", "Inactive / motionless", "Fluctuating", "Unstable"] },
  { id: 60, word: "Tangible", pos: "adjective", phonetic: "/ˈtæn.dʒə.bəl/", definition: "Perceptible by touch; clear and definite.", example: "The campaign produced tangible benefits for the community.", bandTip: "Opposite of 'abstract'; means real or concrete.", correctAnswer: "Real / touchable", quizOptions: ["Abstract", "Real / touchable", "Invisible", "Uncertain"] },

  // Set 13
  { id: 61, word: "Unanimity", pos: "noun", phonetic: "/ˌjuː.nəˈnɪm.ə.ti/", definition: "Full agreement by everyone involved.", example: "The jury reached complete unanimity on the verdict.", bandTip: "Use when describing total consensus.", correctAnswer: "Total agreement", quizOptions: ["Disagreement", "Total agreement", "Debate", "Split vote"] },
  { id: 62, word: "Viable", pos: "adjective", phonetic: "/ˈvaɪ.ə.bəl/", definition: "Capable of working successfully; feasible.", example: "Solar power is a viable alternative to fossil fuels.", bandTip: "Synonym for 'workable' or 'feasible'.", correctAnswer: "Workable / feasible", quizOptions: ["Unrealistic", "Workable / feasible", "Expensive", "Failed"] },
  { id: 63, word: "Warranted", pos: "adjective", phonetic: "/ˈwɒr.ən.tɪd/", definition: "Justified or necessary under the circumstances.", example: "Further investigation is certainly warranted.", bandTip: "Use instead of 'justified' or 'deserving'.", correctAnswer: "Justified / necessary", quizOptions: ["Unnecessary", "Justified / necessary", "Illegal", "Unfair"] },
  { id: 64, word: "Yield", pos: "verb", phonetic: "/jiːld/", definition: "Produce or provide a result, gain, or financial return.", example: "Investments in education yield long-term societal benefits.", bandTip: "Academic verb for 'produce' or 'generate'.", correctAnswer: "Produce / generate", quizOptions: ["Consume", "Produce / generate", "Stop", "Block"] },
  { id: 65, word: "Zealous", pos: "adjective", phonetic: "/ˈzel.əs/", definition: "Having or showing great energy or enthusiasm.", example: "The team was zealous in pursuing environmental reforms.", bandTip: "Strong adjective for enthusiastic advocacy.", correctAnswer: "Enthusiastic / passionate", quizOptions: ["Lazy", "Enthusiastic / passionate", "Indifferent", "Calm"] },

  // Set 14
  { id: 66, word: "Acute", pos: "adjective", phonetic: "/əˈkjuːt/", definition: "Present or experienced to a severe or intense degree.", example: "The city faces an acute shortage of affordable housing.", bandTip: "Use for severe problems: 'acute shortage', 'acute pain'.", correctAnswer: "Severe / intense", quizOptions: ["Mild", "Severe / intense", "Chronic", "Slight"] },
  { id: 67, word: "Benevolent", pos: "adjective", phonetic: "/bəˈnev.əl.ənt/", definition: "Well-meaning and kindly.", example: "The non-profit operates as a benevolent organization.", bandTip: "Great adjective for philanthropic topics.", correctAnswer: "Kind / charitable", quizOptions: ["Cruel", "Kind / charitable", "Selfish", "Greedy"] },
  { id: 68, word: "Cumbersome", pos: "adjective", phonetic: "/ˈkʌm.bə.səm/", definition: "Large or heavy and therefore difficult to carry or use.", example: "Outdated bureaucracy makes the application cumbersome.", bandTip: "Use when describing inefficient systems.", correctAnswer: "Clumsy / inefficient", quizOptions: ["Streamlined", "Clumsy / inefficient", "Fast", "Lightweight"] },
  { id: 69, word: "Depict", pos: "verb", phonetic: "/dɪˈpɪkt/", definition: "Represent or show by a drawing, painting, or words.", example: "The graph depicts the population growth over five decades.", bandTip: "Standard verb for Writing Task 1 visual descriptions.", correctAnswer: "Show / represent", quizOptions: ["Conceal", "Show / represent", "Distort", "Remove"] },
  { id: 70, word: "Equitable", pos: "adjective", phonetic: "/ˈek.wɪ.tə.bəl/", definition: "Fair and impartial.", example: "Governments should ensure equitable access to healthcare.", bandTip: "Band 8 synonym for 'fair' or 'just'.", correctAnswer: "Fair and equal", quizOptions: ["Unfair", "Fair and equal", "Biased", "Unequal"] },

  // Set 15
  { id: 71, word: "Fundamental", pos: "adjective", phonetic: "/ˌfʌn.dəˈmen.təl/", definition: "Forming a necessary base or core; of central importance.", example: "Freedom of speech is a fundamental human right.", bandTip: "Use instead of 'basic' or 'core'.", correctAnswer: "Core / essential", quizOptions: ["Secondary", "Core / essential", "Superficial", "Extra"] },
  { id: 72, word: "Gradual", pos: "adjective", phonetic: "/ˈɡrædʒ.u.əl/", definition: "Taking place or progressing slowly by degrees.", example: "There was a gradual increase in global temperatures.", bandTip: "Crucial modifier for Task 1 trends.", correctAnswer: "Slow and steady", quizOptions: ["Sudden", "Slow and steady", "Rapid", "Instant"] },
  { id: 73, word: "Hypothesis", pos: "noun", phonetic: "/haɪˈpɒθ.ə.sɪs/", definition: "A proposed explanation made on the basis of limited evidence.", example: "Further testing disproved the researcher’s hypothesis.", bandTip: "Essential academic research terminology.", correctAnswer: "Proposed theory", quizOptions: ["Proven fact", "Proposed theory", "Final law", "Conclusion"] },
  { id: 74, word: "Illuminate", pos: "verb", phonetic: "/ɪˈluː.mɪ.neɪt/", definition: "Make clear or help to clarify a topic.", example: "The seminar helped illuminate complex economic principles.", bandTip: "Metaphorical use: 'illuminate an issue'.", correctAnswer: "Clarify / enlighten", quizOptions: ["Darken", "Clarify / enlighten", "Obscure", "Ignore"] },
  { id: 75, word: "Judicious", pos: "adjective", phonetic: "/dʒuːˈdɪʃ.əs/", definition: "Having, showing, or done with good judgment or sense.", example: "Judicious spending kept the university within budget.", bandTip: "Band 8 alternative to 'wise' or 'sensible'.", correctAnswer: "Wise and sensible", quizOptions: ["Foolish", "Wise and sensible", "Rash", "Careless"] },

  // Set 16
  { id: 76, word: "Legitimate", pos: "adjective", phonetic: "/lɪˈdʒɪt.ə.mət/", definition: "Conforming to the law or to rules; valid.", example: "Citizens expressed legitimate concerns about data privacy.", bandTip: "Use for 'valid' arguments or concerns.", correctAnswer: "Valid / lawful", quizOptions: ["Illegal", "Valid / lawful", "False", "Invalid"] },
  { id: 77, word: "Monopolize", pos: "verb", phonetic: "/məˈnɒp.əl.aɪz/", definition: "Have or take greatest control or possession of.", example: "Tech giants should not be allowed to monopolize markets.", bandTip: "Use in business, media, or economics topics.", correctAnswer: "Dominate / control", quizOptions: ["Share", "Dominate / control", "Distribute", "Release"] },
  { id: 78, word: "Nuance", pos: "noun", phonetic: "/ˈnjuː.ɑːns/", definition: "A subtle difference in shade of meaning, expression, or sound.", example: "Translators must understand linguistic nuances.", bandTip: "High-level vocabulary for essay writing discussions.", correctAnswer: "Subtle distinction", quizOptions: ["Gross difference", "Subtle distinction", "Total opposite", "Identical match"] },
  { id: 79, word: "Obliterate", pos: "verb", phonetic: "/əˈblɪt.ə.reɪt/", definition: "Destroy utterly; wipe out.", example: "Natural disasters can obliterate local infrastructure.", bandTip: "Strong verb for complete destruction.", correctAnswer: "Destroy completely", quizOptions: ["Rebuild", "Destroy completely", "Repair", "Create"] },
  { id: 80, word: "Paradigm", pos: "noun", phonetic: "/ˈpær.ə.daɪm/", definition: "A typical pattern or model of something; a worldview.", example: "Remote work caused a paradigm shift in corporate culture.", bandTip: "Phrase: 'paradigm shift'.", correctAnswer: "Model or pattern", quizOptions: ["Exception", "Model or pattern", "Error", "Anomaly"] },

  // Set 17
  { id: 81, word: "Ramification", pos: "noun", phonetic: "/ˌræm.ɪ.fɪˈkeɪ.ʃən/", definition: "A complex or unwelcome consequence of an action.", example: "Automation has severe ramifications for low-skilled labor.", bandTip: "Synonym for 'negative consequence'.", correctAnswer: "Unwelcome outcome", quizOptions: ["Positive benefit", "Unwelcome outcome", "Initial cause", "Starting point"] },
  { id: 82, word: "Sanction", pos: "verb", phonetic: "/ˈsæŋk.ʃən/", definition: "Give official permission or approval for an action.", example: "The council voted to sanction the new development project.", bandTip: "Academic word for 'approve' or 'authorize'.", correctAnswer: "Officially approve", quizOptions: ["Prohibit", "Officially approve", "Cancel", "Deny"] },
  { id: 83, word: "Transient", pos: "adjective", phonetic: "/ˈtræn.zi.ənt/", definition: "Lasting only for a short time; impermanent.", example: "Economic booms are often transient without structural reform.", bandTip: "Opposite of 'permanent' or 'sustained'.", correctAnswer: "Temporary / brief", quizOptions: ["Permanent", "Temporary / brief", "Eternal", "Constant"] },
  { id: 84, word: "Underlying", pos: "adjective", phonetic: "/ˌʌn.dəˈlaɪ.ɪŋ/", definition: "Real but not immediately obvious; fundamental.", example: "Stress was the underlying cause of his illness.", bandTip: "Collocates with 'cause', 'reason', or 'problem'.", correctAnswer: "Fundamental / hidden", quizOptions: ["Surface-level", "Fundamental / hidden", "Unrelated", "Minor"] },

  // Set 18
  { id: 85, word: "Venerable", pos: "adjective", phonetic: "/ˈven.ər.ə.bəl/", definition: "Accorded a great deal of respect, especially because of age or wisdom.", example: "The city is home to several venerable academic institutions.", bandTip: "Use when describing respected organizations or tradition.", correctAnswer: "Respected due to age/wisdom", quizOptions: ["Disrespected", "Respected due to age/wisdom", "Brand new", "Modern"] },
  { id: 86, word: "Widespread", pos: "adjective", phonetic: "/ˈwaɪd.spred/", definition: "Found or distributed over a large area or number of people.", example: "There is widespread support for public health investments.", bandTip: "Essential for Task 2 population trend essays.", correctAnswer: "Extensive / common", quizOptions: ["Limited", "Extensive / common", "Rare", "Localized"] },
  { id: 87, word: "Yielding", pos: "adjective", phonetic: "/ˈjiːl.dɪŋ/", definition: "Compliant or flexible.", example: "A yielding policy allowed room for compromise.", bandTip: "Synonym for 'adaptable' or 'flexible'.", correctAnswer: "Flexible / adaptable", quizOptions: ["Rigid", "Flexible / adaptable", "Strict", "Stubborn"] },
  { id: 88, word: "Zenith", pos: "noun", phonetic: "/ˈzen.ɪθ/", definition: "The time at which something is most powerful or successful.", example: "The empire reached its zenith in the eighteenth century.", bandTip: "High-level substitute for 'peak' or 'pinnacle'.", correctAnswer: "Peak / highest point", quizOptions: ["Lowest point", "Peak / highest point", "Beginning", "Middle"] },
  { id: 89, word: "Aesthetic", pos: "adjective", phonetic: "/esˈθet.ɪk/", definition: "Concerned with beauty or the appreciation of beauty.", example: "Modern architecture balances functional and aesthetic qualities.", bandTip: "Use in art, culture, and architecture essay topics.", correctAnswer: "Relating to beauty", quizOptions: ["Practical only", "Relating to beauty", "Financial", "Scientific"] },

  // Set 19
  { id: 90, word: "Brevity", pos: "noun", phonetic: "/ˈbrev.ə.ti/", definition: "Concise and exact use of words in writing or speech.", example: "The examiner appreciated the brevity and clarity of the answer.", bandTip: "Great noun for communication discussions.", correctAnswer: "Conciseness / shortness", quizOptions: ["Lengthiness", "Conciseness / shortness", "Confusion", "Repetition"] },
  { id: 91, word: "Catalyst", pos: "noun", phonetic: "/ˈkæt.əl.ɪst/", definition: "A person or thing that precipitates an event or change.", example: "Technology served as a catalyst for educational reform.", bandTip: "Phrase: 'act as a catalyst for'.", correctAnswer: "Triggers change", quizOptions: ["Prevents change", "Triggers change", "Blocks progress", "Slows down"] },
  { id: 92, word: "Dichotomy", pos: "noun", phonetic: "/daɪˈkɒt.ə.mi/", definition: "A division or contrast between two things that are represented as opposed.", example: "There is a sharp dichotomy between theory and practice.", bandTip: "Band 8 word for discussing contrasting viewpoints.", correctAnswer: "Sharp contrast / division", quizOptions: ["Perfect union", "Sharp contrast / division", "Similarity", "Blended total"] },
  { id: 93, word: "Equivocal", pos: "adjective", phonetic: "/ɪˈkwɪv.ə.kəl/", definition: "Open to more than one interpretation; ambiguous.", example: "The survey results produced an equivocal conclusion.", bandTip: "Use when research results are uncertain.", correctAnswer: "Ambiguous / uncertain", quizOptions: ["Definite", "Ambiguous / uncertain", "Clear-cut", "Unquestionable"] },
  { id: 94, word: "Futility", pos: "noun", phonetic: "/fjuːˈtɪl.ə.ti/", definition: "Pointlessness or uselessness.", example: "Critics pointed out the futility of short-term fixes.", bandTip: "Noun form of 'futile'.", correctAnswer: "Uselessness", quizOptions: ["Usefulness", "Uselessness", "Success", "Profitability"] },

  // Set 20
  { id: 95, word: "Guise", pos: "noun", phonetic: "/ɡaɪz/", definition: "An external form, appearance, or manner of presentation.", example: "Selfish motives were hidden under the guise of charity.", bandTip: "Phrase: 'under the guise of'.", correctAnswer: "Outward appearance", quizOptions: ["Inner truth", "Outward appearance", "Fact", "Document"] },
  { id: 96, word: "Homogeneous", pos: "adjective", phonetic: "/ˌhɒm.əˈdʒiː.ni.əs/", definition: "Of the same kind; alike.", example: "Modern global cities are becoming increasingly homogeneous.", bandTip: "Opposite of 'diverse' or 'heterogeneous'.", correctAnswer: "Uniform / alike", quizOptions: ["Diverse", "Uniform / alike", "Varied", "Complex"] },
  { id: 97, word: "Inherent", pos: "adjective", phonetic: "/ɪnˈher.ənt/", definition: "Existing in something as a permanent, essential, or characteristic attribute.", example: "Every investment carries inherent financial risks.", bandTip: "Band 8 synonym for 'intrinsic' or 'built-in'.", correctAnswer: "Built-in / natural", quizOptions: ["External", "Built-in / natural", "Added later", "Optional"] },
  { id: 98, word: "Normative", pos: "adjective", phonetic: "/ˈnɔː.mə.tɪv/", definition: "Establishing, relating to, or deriving from a standard or norm.", example: "The study establishes normative guidelines for policy.", bandTip: "Academic term for establishing standards.", correctAnswer: "Standard-setting", quizOptions: ["Abnormal", "Standard-setting", "Irrelevant", "Random"] },
  { id: 99, word: "Omnipresent", pos: "adjective", phonetic: "/ˌɒm.nɪˈprez.ənt/", definition: "Widely or constantly encountered; widespread.", example: "Digital advertising has become omnipresent in daily life.", bandTip: "High-level synonym for 'ubiquitous'.", correctAnswer: "Ever-present", quizOptions: ["Rarely seen", "Ever-present", "Historical", "Extinct"] },
  { id: 100, word: "Vindicate", pos: "verb", phonetic: "/ˈvɪn.dɪ.keɪt/", definition: "Clear someone of blame or suspicion; prove to be right.", example: "Subsequent research served to vindicate her original theory.", bandTip: "Use when proven correct after initial doubt.", correctAnswer: "Prove right / clear blame", quizOptions: ["Blame", "Prove right / clear blame", "Disprove", "Accuse"] }
];

const WORDS_PER_SET = 5;

export default function VocabularyPage() {
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [activeWordInSet, setActiveWordInSet] = useState(0);
  const [learnedIds, setLearnedIds] = useState<number[]>([]);
  const [showTip, setShowTip] = useState(false);

  // Quiz States
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  const totalSets = Math.ceil(ALL_VOCAB.length / WORDS_PER_SET);
  
  const currentSetWords = ALL_VOCAB.slice(
    currentSetIndex * WORDS_PER_SET, 
    (currentSetIndex + 1) * WORDS_PER_SET
  );

  const currentWord = currentSetWords[activeWordInSet];
  const currentQuizWord = currentSetWords[quizQuestionIndex];

  const toggleLearned = (id: number) => {
    if (learnedIds.includes(id)) {
      setLearnedIds(learnedIds.filter(item => item !== id));
    } else {
      setLearnedIds([...learnedIds, id]);
    }
  };

  const speakWord = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const startQuiz = () => {
    setIsQuizMode(true);
    setQuizQuestionIndex(0);
    setSelectedAnswers({});
    setQuizCompleted(false);
  };

  const handleSelectAnswer = (option: string) => {
    const updated = { ...selectedAnswers, [currentQuizWord.id]: option };
    setSelectedAnswers(updated);

    if (quizQuestionIndex < currentSetWords.length - 1) {
      setQuizQuestionIndex(quizQuestionIndex + 1);
    } else {
      setQuizCompleted(true);
      // Auto mark correctly answered words as mastered
      currentSetWords.forEach(w => {
        if (updated[w.id] === w.correctAnswer && !learnedIds.includes(w.id)) {
          setLearnedIds(prev => [...prev, w.id]);
        }
      });
    }
  };

  const handleNextSet = () => {
    if (currentSetIndex < totalSets - 1) {
      setCurrentSetIndex(currentSetIndex + 1);
      setActiveWordInSet(0);
      setShowTip(false);
      setIsQuizMode(false);
      setQuizCompleted(false);
    }
  };

  const handlePrevSet = () => {
    if (currentSetIndex > 0) {
      setCurrentSetIndex(currentSetIndex - 1);
      setActiveWordInSet(0);
      setShowTip(false);
      setIsQuizMode(false);
      setQuizCompleted(false);
    }
  };

  const calculateScore = () => {
    let score = 0;
    currentSetWords.forEach(w => {
      if (selectedAnswers[w.id] === w.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/learn" className="text-slate-400 hover:text-white flex items-center gap-2 text-sm self-start sm:self-auto">
          <ArrowLeft className="w-4 h-4" /> Back to Learning Hub
        </Link>
        
        {/* Set Selector Controls */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-1.5 shadow-md">
          <button 
            onClick={handlePrevSet} 
            disabled={currentSetIndex === 0}
            className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <span className="text-xs font-semibold text-indigo-400 px-2">
            Set {currentSetIndex + 1} of {totalSets}
          </span>

          <button 
            onClick={handleNextSet} 
            disabled={currentSetIndex === totalSets - 1}
            className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Global Mastery Progress Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span className="text-xs font-medium text-slate-300">
            Total Mastery: <strong className="text-white">{learnedIds.length}</strong> / {ALL_VOCAB.length} Words
          </span>
        </div>
        <div className="w-32 sm:w-48 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
          <div 
            className="bg-emerald-500 h-full transition-all duration-300"
            style={{ width: `${(learnedIds.length / ALL_VOCAB.length) * 100}%` }}
          />
        </div>
      </div>

      {/* 5-Word Tabs Selector */}
      {!isQuizMode && (
        <div className="grid grid-cols-5 gap-2">
          {currentSetWords.map((item, idx) => {
            const isLearned = learnedIds.includes(item.id);
            const isActive = idx === activeWordInSet;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveWordInSet(idx);
                  setShowTip(false);
                }}
                className={`py-2 px-2 rounded-xl border text-xs font-medium flex items-center justify-between transition-all ${
                  isActive 
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-md' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="truncate">{idx + 1}. {item.word}</span>
                {isLearned && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      {!isQuizMode ? (
        
        /* FLASHCARD STUDY MODE */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl relative">
          
          <div className="flex items-start justify-between border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-extrabold text-white">{currentWord.word}</h1>
                <button 
                  onClick={() => speakWord(currentWord.word)}
                  className="p-2 bg-slate-800 hover:bg-indigo-600/20 hover:text-indigo-400 text-slate-400 rounded-lg transition-colors"
                  title="Listen Pronunciation"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-indigo-400 font-mono mt-1">
                <span className="italic text-slate-500">{currentWord.pos}</span> • {currentWord.phonetic}
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleLearned(currentWord.id)}
              className={`border-slate-800 text-xs ${
                learnedIds.includes(currentWord.id)
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              {learnedIds.includes(currentWord.id) ? 'Mastered' : 'Mark as Mastered'}
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Definition</h3>
              <p className="text-base text-slate-200 mt-1">{currentWord.definition}</p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
              <h3 className="text-xs uppercase font-semibold text-indigo-400 tracking-wider flex items-center gap-1.5">
                <BookMarked className="w-3.5 h-3.5" /> IELTS Context Sentence
              </h3>
              <p className="text-sm text-slate-300 mt-1 italic">"{currentWord.example}"</p>
            </div>
          </div>

          <div className="pt-2">
            {!showTip ? (
              <button 
                onClick={() => setShowTip(true)}
                className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium"
              >
                <Sparkles className="w-3.5 h-3.5" /> Reveal Examiner Band 8+ Tip
              </button>
            ) : (
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span><strong>IELTS Tip:</strong> {currentWord.bandTip}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setActiveWordInSet(prev => Math.max(0, prev - 1))} 
              disabled={activeWordInSet === 0}
              className="border-slate-800 text-slate-300 hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Previous Word
            </Button>

            {activeWordInSet < currentSetWords.length - 1 ? (
              <Button 
                size="sm"
                onClick={() => setActiveWordInSet(prev => prev + 1)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                Next Word <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button 
                size="sm"
                onClick={startQuiz}
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold shadow-lg"
              >
                <HelpCircle className="w-4 h-4 mr-1.5" /> Take Set {currentSetIndex + 1} Quiz
              </Button>
            )}
          </div>

        </div>

      ) : (

        /* 5-WORD PRACTICE QUIZ MODE */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
          
          {!quizCompleted ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                  Quiz Mode • Set {currentSetIndex + 1}
                </span>
                <span className="text-xs text-slate-400">
                  Question {quizQuestionIndex + 1} of 5
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  What is the correct meaning of <span className="text-indigo-400">"{currentQuizWord.word}"</span>?
                </h2>
                <p className="text-xs text-slate-400 mt-1">Select the best option below:</p>
              </div>

              <div className="grid gap-3">
                {currentQuizWord.quizOptions.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(option)}
                    className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 text-left text-sm text-slate-200 hover:border-indigo-500 hover:bg-indigo-600/10 transition-all font-medium"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Quiz Score Summary */
            <div className="space-y-6 text-center py-4">
              <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl w-fit mx-auto">
                <Award className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Set {currentSetIndex + 1} Quiz Completed!</h2>
                <p className="text-slate-300 text-sm">
                  You scored <strong className="text-indigo-400">{calculateScore()} / 5</strong>. Correct answers are automatically added to your Total Mastery!
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left space-y-2 max-w-md mx-auto">
                {currentSetWords.map(w => {
                  const isCorrect = selectedAnswers[w.id] === w.correctAnswer;
                  return (
                    <div key={w.id} className="flex items-center justify-between text-xs py-1 border-b border-slate-900 last:border-0">
                      <span className="font-semibold text-slate-200">{w.word}</span>
                      {isCorrect ? (
                        <span className="text-emerald-400 flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Correct</span>
                      ) : (
                        <span className="text-rose-400 flex items-center gap-1"><XCircle className="w-3.5 h-3.5" /> Incorrect</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsQuizMode(false);
                    setActiveWordInSet(0);
                  }}
                  className="border-slate-800 text-slate-300 hover:bg-slate-800"
                >
                  <RotateCcw className="w-4 h-4 mr-1.5" /> Review Set {currentSetIndex + 1}
                </Button>

                <Button
                  onClick={handleNextSet}
                  disabled={currentSetIndex === totalSets - 1}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                >
                  Start Next Set (Set {currentSetIndex + 2}) <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}