import { useState, useCallback, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, CheckCircle2, ChevronRight,
  Award, Clock, BookOpen, FileText, HelpCircle, Zap,
  ArrowLeft, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { AssignmentSection } from "@/components/lesson/AssignmentSection";
import { QuizSection } from "@/components/lesson/QuizSection";

const lessonData = {
  track: "Finance",
  title: "Compound Interest & Time Value of Money",
  zlevel: 4,
  zexzReward: 150,
  estimatedTime: "25 min",
  sections: [
    {
      id: "video",
      type: "video" as const,
      title: "Understanding Compound Growth",
      completed: false,
    },
    {
      id: "text",
      type: "text" as const,
      title: "Core Concepts Breakdown",
      completed: false,
    },
    {
      id: "quiz",
      type: "quiz" as const,
      title: "Knowledge Check",
      completed: false,
    },
    {
      id: "assignment",
      type: "assignment" as const,
      title: "Practical Assignment",
      completed: false,
    },
  ],
};

const quizQuestions = [
  {
    question: "If you invest ,000 at 8% annual compound interest, approximately how much will you have after 10 years?",
    options: [",800", ",159", ",594", ",480"],
    correct: 1,
  },
  {
    question: "What is the 'Rule of 72' used to estimate?",
    options: [
      "Maximum investment return",
      "Time to double your money",
      "Optimal portfolio allocation",
      "Tax liability on gains",
    ],
    correct: 1,
  },
  {
    question: "Which factor has the GREATEST impact on compound interest growth?",
    options: ["Interest rate", "Initial principal", "Time", "Compounding frequency"],
    correct: 2,
  },
];

const sectionIcon = (type: string) => {
  switch (type) {
    case "video": return Play;
    case "text": return FileText;
    case "quiz": return HelpCircle;
    case "assignment": return Upload;
    default: return BookOpen;
  }
};

import { Upload } from "lucide-react";

// ⚡ Bolt Optimization: Extract static array derivation to module level
// This prevents redundant array memory allocations and limits garbage collection overhead on every render.
const sectionOrder = lessonData.sections.map((s) => s.id);

// ⚡ Bolt Optimization: Wrap LessonSidebar in React.memo()
// This prevents the sidebar from re-rendering when the parent Lesson component
// updates its state (like quizAnswers) but the sidebar props haven't changed.
const LessonSidebar = memo(({
  sections,
  activeSection,
  completedSections,
  setActiveSection,
  zexzReward
}: {
  sections: typeof lessonData.sections,
  activeSection: string,
  completedSections: string[],
  setActiveSection: (id: string) => void,
  zexzReward: number
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass rounded-2xl p-4 h-fit lg:sticky lg:top-24"
    >
      <h3 className="font-display text-sm font-bold text-foreground mb-4">Lesson Sections</h3>
      <nav className="space-y-1">
        {sections.map((section) => {
          const Icon = sectionIcon(section.type);
          const isActive = activeSection === section.id;
          const isCompleted = completedSections.includes(section.id);
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
              ) : (
                <Icon className="w-4 h-4 shrink-0" />
              )}
              <span className="truncate">{section.title}</span>
            </button>
          );
        })}
      </nav>

      {completedSections.length === sections.length && (
        <div className="mt-6 p-4 rounded-xl gradient-gold text-center">
          <Award className="w-8 h-8 mx-auto mb-2 text-accent-foreground" />
          <p className="font-display text-sm font-bold text-accent-foreground">Lesson Complete!</p>
          <p className="text-xs text-accent-foreground/80 mt-1">+{zexzReward} zEXZ earned</p>
        </div>
      )}
    </motion.div>
  );
});
LessonSidebar.displayName = "LessonSidebar";

const Lesson = () => {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("video");
  const [completedSections, setCompletedSections] = useState<string[]>([]);

  // ⚡ Bolt Optimization: Keep quiz state in parent to preserve answers when switching sections,
  // but we pass it down to QuizSection which handles the UI without forcing the entire Lesson
  // to re-render on every keystroke/selection (since QuizSection is memoized and only re-renders when these specific props change).
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [videoPlaying, setVideoPlaying] = useState(false);


  // ⚡ Bolt Optimization: Memoize markComplete using useCallback
  // To avoid breaking React.memo inside child components like AssignmentSection
  // we must keep a stable function reference.
  const markComplete = useCallback((id: string) => {
    setCompletedSections((prev) => {
      if (!prev.includes(id)) {
        return [...prev, id];
      }
      return prev;
    });
  }, []);

  // ⚡ Bolt Optimization: Memoize goToNext using useCallback
  // Passed as onNext to QuizSection, which is memoized.
  const goToNext = useCallback(() => {
    const idx = sectionOrder.indexOf(activeSection);
    if (idx < sectionOrder.length - 1) {
      markComplete(activeSection);
      setActiveSection(sectionOrder[idx + 1]);
    }
  }, [activeSection, markComplete]);

  // ⚡ Bolt Optimization: Memoize goToPrev using useCallback
  // Prevents recreation of this handler on every state change.
  // Passed as onPrev to AssignmentSection, which is memoized.
  const goToPrev = useCallback(() => {
    const idx = sectionOrder.indexOf(activeSection);
    if (idx > 0) setActiveSection(sectionOrder[idx - 1]);
  }, [activeSection]);

  // ⚡ Bolt Optimization: Memoize progress calculation using useMemo
  // This prevents recalculating the progress percentage on every component render,
  // especially helpful if the lesson structure becomes dynamic or the component renders frequently.
  const progress = useMemo(() => {
    return (completedSections.length / lessonData.sections.length) * 100;
  }, [completedSections.length]);

  // ⚡ Bolt Optimization: Memoize handleQuizComplete using useCallback
  // Stable reference ensures `React.memo` inside QuizSection skips re-renders.
  const handleQuizComplete = useCallback((score: number, total: number) => {
    setQuizSubmitted(true);
    if (score === total) {
      markComplete("quiz");
      toast({ title: "Perfect Score!", description: `You earned ${50} bonus zEXZ!` });
    } else {
      toast({
        title: `${score}/${total} Correct`,
        description: score >= 2 ? "Good job! Section complete." : "Review the material and try again.",
      });
      if (score >= 2) markComplete("quiz");
    }
  }, [markComplete, toast]);

  // ⚡ Bolt Optimization: Memoize handleAssignmentComplete using useCallback
  // Stable reference ensures `React.memo` inside AssignmentSection skips re-renders.
  const handleAssignmentComplete = useCallback(() => {
    markComplete("assignment");
  }, [markComplete]);

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <span className="text-primary font-medium">{lessonData.track}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>ZLevel {lessonData.zlevel}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">{lessonData.title}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            {lessonData.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{lessonData.estimatedTime}</span>
            <span className="flex items-center gap-1.5 text-accent"><Zap className="w-4 h-4" />{lessonData.zexzReward} zEXZ</span>
            <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" />{lessonData.sections.length} sections</span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Progress value={progress} className="h-2 flex-1 bg-secondary" />
            <span className="text-xs font-display text-primary font-bold">{Math.round(progress)}%</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-6">
          {/* Sidebar */}
          <LessonSidebar
            sections={lessonData.sections}
            activeSection={activeSection}
            completedSections={completedSections}
            setActiveSection={setActiveSection}
            zexzReward={lessonData.zexzReward}
          />

          {/* Main Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="glass rounded-2xl p-6 md:p-8"
            >
              {/* Video Section */}
              {activeSection === "video" && (
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground mb-6">
                    <Play className="w-5 h-5 inline mr-2 text-primary" />
                    Understanding Compound Growth
                  </h2>
                  <div
                    className="relative w-full aspect-video rounded-xl bg-secondary overflow-hidden mb-6 cursor-pointer group"
                    onClick={() => setVideoPlaying(!videoPlaying)}
                  >
                    <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                      {!videoPlaying ? (
                        <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                          <Play className="w-8 h-8 text-primary-foreground ml-1" />
                        </div>
                      ) : (
                        <div className="text-center">
                          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3 animate-pulse-glow">
                            <Play className="w-6 h-6 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground">Video playing… (placeholder)</p>
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary">
                      <div className="h-full bg-primary w-0 group-hover:w-1/4 transition-all duration-1000" />
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    In this video, we explore how compound interest accelerates wealth building over time.
                    You'll learn the mathematical foundations and see real-world examples of exponential growth
                    applied to personal finance.
                  </p>
                  <div className="flex justify-end">
                    <Button onClick={goToNext} className="gradient-primary text-primary-foreground font-semibold">
                      Continue <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Text Section */}
              {activeSection === "text" && (
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground mb-6">
                    <FileText className="w-5 h-5 inline mr-2 text-primary" />
                    Core Concepts Breakdown
                  </h2>
                  <div className="prose prose-invert max-w-none space-y-6 text-sm text-foreground/90 leading-relaxed">
                    <div className="glass rounded-xl p-5 border-l-4 border-primary">
                      <h3 className="font-display text-base font-bold text-primary mb-2">What is Compound Interest?</h3>
                      <p className="text-muted-foreground">
                        Compound interest is interest calculated on the initial principal <em>and</em> on the
                        accumulated interest from previous periods. Unlike simple interest, which only earns
                        returns on your original investment, compound interest creates a snowball effect where
                        your money grows exponentially over time.
                      </p>
                    </div>

                    <div className="glass rounded-xl p-5 border-l-4 border-accent">
                      <h3 className="font-display text-base font-bold text-accent mb-2">The Formula</h3>
                      <div className="bg-secondary/60 rounded-lg p-4 font-mono text-center text-lg text-foreground my-3">
                        A = P(1 + r/n)<sup>nt</sup>
                      </div>
                      <ul className="space-y-1 text-muted-foreground">
                        <li><strong className="text-foreground">A</strong> = Final amount</li>
                        <li><strong className="text-foreground">P</strong> = Principal (initial investment)</li>
                        <li><strong className="text-foreground">r</strong> = Annual interest rate (decimal)</li>
                        <li><strong className="text-foreground">n</strong> = Compounding frequency per year</li>
                        <li><strong className="text-foreground">t</strong> = Time in years</li>
                      </ul>
                    </div>

                    <div className="glass rounded-xl p-5 border-l-4 border-success">
                      <h3 className="font-display text-base font-bold text-success mb-2">The Rule of 72</h3>
                      <p className="text-muted-foreground">
                        A quick way to estimate how long it takes to double your money: divide 72 by the
                        annual interest rate. At 8% return, your money doubles in approximately <strong className="text-foreground">9 years</strong>.
                        At 12%, it doubles in just <strong className="text-foreground">6 years</strong>.
                      </p>
                    </div>

                    <div className="glass rounded-xl p-5">
                      <h3 className="font-display text-base font-bold text-foreground mb-2">Key Takeaways</h3>
                      <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                        <li>Start investing as early as possible — time is your greatest asset.</li>
                        <li>Even small, consistent contributions compound into significant wealth.</li>
                        <li>The difference between 6% and 10% returns is massive over decades.</li>
                        <li>Reinvesting dividends and returns accelerates the compounding effect.</li>
                      </ol>
                    </div>
                  </div>
                  <div className="flex justify-between mt-8">
                    <Button variant="outline" onClick={goToPrev}>
                      <ArrowLeft className="w-4 h-4 mr-1" /> Previous
                    </Button>
                    <Button onClick={goToNext} className="gradient-primary text-primary-foreground font-semibold">
                      Continue <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Quiz Section */}
              {activeSection === "quiz" && (
                <QuizSection
                  quizQuestions={quizQuestions}
                  quizAnswers={quizAnswers}
                  setQuizAnswers={setQuizAnswers}
                  quizSubmitted={quizSubmitted}
                  onComplete={handleQuizComplete}
                  onPrev={goToPrev}
                  onNext={goToNext}
                  zexzReward={50}
                />
              )}

              {/* Assignment Section */}
              {activeSection === "assignment" && (
                <AssignmentSection
                    onComplete={handleAssignmentComplete}
                    onPrev={goToPrev}
                    zexzReward={lessonData.zexzReward}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
