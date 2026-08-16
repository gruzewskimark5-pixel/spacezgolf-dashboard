import { useState, memo } from "react";
import { Upload, Award, Circle, Send, ArrowLeft, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface AssignmentSectionProps {
  onComplete: () => void;
  onPrev: () => void;
  zexzReward: number;
}

// ⚡ Bolt Optimization: Extract static array derivation to module level
// This prevents redundant array memory allocations and limits garbage collection overhead on every render.
const rubricCriteria = ["Accuracy of calculations", "Quality of analysis", "Depth of reflection", "Presentation clarity"];

// ⚡ Bolt Optimization: Wrap AssignmentSection in React.memo()
// This prevents AssignmentSection from re-rendering when the parent Lesson component
// updates its state (like video playback) but the assignment props haven't changed.
// Expected Impact: Reduces unnecessary React rendering cycles by avoiding re-renders
// for this section while user interacts with unrelated active sections.
export const AssignmentSection = memo(({ onComplete, onPrev, zexzReward }: AssignmentSectionProps) => {
  const { toast } = useToast();
  const [assignmentText, setAssignmentText] = useState("");
  const [assignmentFile, setAssignmentFile] = useState<string | null>(null);
  const [assignmentSubmitted, setAssignmentSubmitted] = useState(false);

  const handleAssignmentSubmit = () => {
    if (!assignmentText.trim()) return;
    setAssignmentSubmitted(true);
    onComplete();
    toast({
      title: "Assignment Submitted!",
      description: "Your submission is being evaluated by the AI rubric.",
    });
  };

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-foreground mb-2">
        <Upload className="w-5 h-5 inline mr-2 text-primary" />
        Practical Assignment
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        Complete this project to earn mastery validation and zEXZ rewards.
      </p>

      <div className="glass rounded-xl p-5 border-l-4 border-accent mb-6">
        <h3 className="font-display text-sm font-bold text-accent mb-2">Task</h3>
        <p className="text-sm text-muted-foreground">
          Build a compound interest calculator. Given principal, rate, time, and compounding frequency,
          calculate the final amount. Show how changing each variable impacts growth. Write a
          200-word reflection on which variable surprised you the most and why.
        </p>
      </div>

      <div className="glass rounded-xl p-5 mb-6">
        <h3 className="font-display text-sm font-bold text-foreground mb-1">AI Rubric Criteria</h3>
        <p className="text-xs text-muted-foreground mb-3">Your submission will be scored on:</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {rubricCriteria.map((c) => (
            <div key={c} className="flex items-center gap-2 text-sm text-foreground/80">
              <Circle className="w-3 h-3 text-primary" />
              {c}
            </div>
          ))}
        </div>
      </div>

      {!assignmentSubmitted ? (
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Your Response</Label>
            <Textarea
              value={assignmentText}
              onChange={(e) => setAssignmentText(e.target.value)}
              placeholder="Write your analysis and reflection here…"
              className="min-h-[160px] bg-secondary/40 border-border"
            />
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Attach File (optional)</Label>
            <div className="flex items-center gap-3">
              <Input
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setAssignmentFile(e.target.files?.[0]?.name || null)
                }
                className="bg-secondary/40 border-border file:text-primary file:font-medium"
              />
              {assignmentFile && (
                <span className="text-xs text-success">{assignmentFile}</span>
              )}
            </div>
          </div>
          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={onPrev}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Previous
            </Button>
            <Button
              onClick={handleAssignmentSubmit}
              disabled={!assignmentText.trim()}
              className="gradient-primary text-primary-foreground font-semibold"
            >
              <Send className="w-4 h-4 mr-1" /> Submit Assignment
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4 glow-gold">
            <Award className="w-8 h-8 text-accent-foreground" />
          </div>
          <h3 className="font-display text-lg font-bold text-foreground mb-2">Submission Received!</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Your assignment is being evaluated by the AI scoring rubric.<br />
            Results will appear on your dashboard.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-display font-bold">
            <Zap className="w-4 h-4" /> +{zexzReward} zEXZ Pending
          </div>
          <div className="mt-6">
            <Button variant="outline" onClick={onPrev}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Review Sections
            </Button>
          </div>
        </div>
      )}
    </div>
  );
});

AssignmentSection.displayName = "AssignmentSection";
