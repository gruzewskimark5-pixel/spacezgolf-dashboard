import { memo } from "react";
import { HelpCircle, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

interface QuizSectionProps {
  quizQuestions: QuizQuestion[];
  quizAnswers: Record<number, string>;
  setQuizAnswers: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  quizSubmitted: boolean;
  onComplete: (score: number, total: number) => void;
  onPrev: () => void;
  onNext: () => void;
  zexzReward: number;
}

export const QuizSection = memo(({ quizQuestions, quizAnswers, setQuizAnswers, quizSubmitted, onComplete, onPrev, onNext, zexzReward }: QuizSectionProps) => {

  const handleQuizSubmit = () => {
    const score = quizQuestions.filter(
      (q, i) => Number(quizAnswers[i]) === q.correct
    ).length;
    onComplete(score, quizQuestions.length);
  };

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-foreground mb-6">
        <HelpCircle className="w-5 h-5 inline mr-2 text-primary" />
        Knowledge Check
      </h2>
      <div className="space-y-8">
        {quizQuestions.map((q, qi) => {
          const isCorrect = quizSubmitted && Number(quizAnswers[qi]) === q.correct;
          const isWrong = quizSubmitted && quizAnswers[qi] !== undefined && Number(quizAnswers[qi]) !== q.correct;
          return (
            <div
              key={qi}
              className={`glass rounded-xl p-5 transition-all ${
                isCorrect ? "border-success/50 border" : isWrong ? "border-destructive/50 border" : ""
              }`}
            >
              <p className="font-medium text-foreground mb-4">
                <span className="font-display text-primary mr-2">Q{qi + 1}.</span>
                {q.question}
              </p>
              <RadioGroup
                value={quizAnswers[qi]}
                onValueChange={(v) =>
                  !quizSubmitted && setQuizAnswers((prev) => ({ ...prev, [qi]: v }))
                }
                className="space-y-2"
              >
                {q.options.map((opt, oi) => {
                  const isThisCorrect = quizSubmitted && oi === q.correct;
                  const isThisWrong = quizSubmitted && Number(quizAnswers[qi]) === oi && oi !== q.correct;
                  return (
                    <div
                      key={oi}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                        isThisCorrect
                          ? "bg-success/10 border border-success/30"
                          : isThisWrong
                          ? "bg-destructive/10 border border-destructive/30"
                          : "bg-secondary/30 hover:bg-secondary/60"
                      }`}
                    >
                      <RadioGroupItem value={String(oi)} id={`q${qi}-o${oi}`} disabled={quizSubmitted} />
                      <Label htmlFor={`q${qi}-o${oi}`} className="cursor-pointer flex-1 text-sm text-foreground/90">
                        {opt}
                      </Label>
                      {isThisCorrect && <CheckCircle2 className="w-4 h-4 text-success" />}
                    </div>
                  );
                })}
              </RadioGroup>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onPrev}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Previous
        </Button>
        {!quizSubmitted ? (
          <Button
            onClick={handleQuizSubmit}
            disabled={Object.keys(quizAnswers).length < quizQuestions.length}
            className="gradient-primary text-primary-foreground font-semibold"
          >
            Submit Answers
          </Button>
        ) : (
          <Button onClick={onNext} className="gradient-primary text-primary-foreground font-semibold">
            Continue <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        )}
      </div>
    </div>
  );
});

QuizSection.displayName = "QuizSection";
