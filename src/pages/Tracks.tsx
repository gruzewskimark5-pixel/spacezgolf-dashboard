import { motion } from "framer-motion";
import { TrendingUp, Brain, Target, Sparkles, Heart, BookOpen, Lock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";

const allTracks = [
  {
    name: "Finance",
    icon: TrendingUp,
    desc: "Master budgeting, investing, compound interest, and financial independence strategies.",
    lessons: 12,
    completed: 8,
    zlevel: 4,
    enrolled: true,
  },
  {
    name: "Psychology",
    icon: Brain,
    desc: "Understand cognitive biases, emotional intelligence, and behavioral patterns.",
    lessons: 15,
    completed: 6,
    zlevel: 2,
    enrolled: true,
  },
  {
    name: "Real Estate",
    icon: Target,
    desc: "Learn property analysis, deal structures, and passive income through real estate.",
    lessons: 10,
    completed: 2,
    zlevel: 1,
    enrolled: true,
  },
  {
    name: "Recovery",
    icon: Heart,
    desc: "Build resilience, develop coping mechanisms, and transform setbacks into growth.",
    lessons: 8,
    completed: 0,
    zlevel: 0,
    enrolled: false,
  },
  {
    name: "Entrepreneurship",
    icon: Sparkles,
    desc: "Launch and scale ventures with lean methodology, sales skills, and growth tactics.",
    lessons: 14,
    completed: 0,
    zlevel: 0,
    enrolled: false,
  },
];

const Tracks = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Skill <span className="text-primary">Tracks</span>
          </h1>
          <p className="text-muted-foreground">Choose your path and master real-world competencies.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allTracks.map((track, i) => (
            <motion.div
              key={track.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-8 flex flex-col hover:glow-box transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
                  <track.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                {track.enrolled ? (
                  <span className="flex items-center gap-1 text-xs font-medium text-success">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                    <Lock className="w-3.5 h-3.5" /> Not started
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-2">{track.name}</h3>
              <p className="text-sm text-muted-foreground mb-6 flex-1">{track.desc}</p>

              {track.enrolled && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">{track.completed}/{track.lessons} lessons</span>
                    <span className="font-display text-xs text-primary font-bold">ZLevel {track.zlevel}</span>
                  </div>
                  <Progress value={(track.completed / track.lessons) * 100} className="h-2 bg-secondary" />
                </div>
              )}

              <div className="flex items-center gap-3">
                <Button
                  onClick={() => navigate(`/lesson/${track.name.toLowerCase()}`)}
                  className={
                    track.enrolled
                      ? "flex-1 gradient-primary text-primary-foreground font-semibold"
                      : "flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-semibold"
                  }
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  {track.enrolled ? "Continue" : "Start Track"}
                </Button>
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span>{track.lessons} lessons</span>
                <span>·</span>
                <span>Project-based</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tracks;
