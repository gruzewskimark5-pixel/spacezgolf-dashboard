import { motion } from "framer-motion";
import { Zap, Trophy, BookOpen, Star, ChevronRight, Flame } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

const activeTracks = [
  { name: "Finance", progress: 65, zlevel: 4, lessons: 12, completed: 8, color: "bg-primary" },
  { name: "Psychology", progress: 40, zlevel: 2, lessons: 15, completed: 6, color: "bg-accent" },
  { name: "Real Estate", progress: 20, zlevel: 1, lessons: 10, completed: 2, color: "bg-success" },
];

const recentActivity = [
  { action: "Completed Lesson: Compound Interest Basics", points: 150, time: "2h ago" },
  { action: "Mastery Task Submitted: Budget Analysis", points: 500, time: "5h ago" },
  { action: "Quiz Passed: Cognitive Biases 101", points: 100, time: "1d ago" },
  { action: "ZLevel Up! Finance → Level 4", points: 1000, time: "1d ago" },
];

// ⚡ Bolt Optimization: Extract static array derivation to module level
// This prevents redundant array memory allocations and limits garbage collection overhead on every render.
const dashboardStats = [
  { icon: Zap, label: "zEXZ Points", value: "4,750", sub: "+350 today", accent: true },
  { icon: Trophy, label: "Global Rank", value: "#42", sub: "Top 5%", accent: false },
  { icon: Flame, label: "Day Streak", value: "14", sub: "Personal best!", accent: false },
  { icon: Star, label: "Mastery Tasks", value: "12/18", sub: "67% complete", accent: false },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Welcome back, <span className="text-primary">Learner</span>
          </h1>
          <p className="text-muted-foreground">Your mastery journey continues. Keep pushing forward.</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {dashboardStats.map((stat, i) => (
            <div key={i} className={`glass rounded-2xl p-6 ${stat.accent ? "glow-box border-primary/20" : ""}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.accent ? "gradient-primary" : "bg-secondary"}`}>
                  <stat.icon className={`w-5 h-5 ${stat.accent ? "text-primary-foreground" : "text-muted-foreground"}`} />
                </div>
              </div>
              <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              <div className={`text-xs mt-1 ${stat.accent ? "text-primary" : "text-success"}`}>{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Tracks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold text-foreground">Active Tracks</h2>
              <Link to="/tracks" className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {activeTracks.map((track, i) => (
                <Link to="/tracks" key={i}>
                  <div className="glass rounded-2xl p-6 hover:glow-box transition-all duration-300 group cursor-pointer">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${track.color} flex items-center justify-center`}>
                          <BookOpen className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-foreground">{track.name}</h3>
                          <span className="text-xs text-muted-foreground">{track.completed}/{track.lessons} lessons</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-display text-sm text-primary font-bold">ZLevel {track.zlevel}</div>
                        <div className="text-xs text-muted-foreground">{track.progress}%</div>
                      </div>
                    </div>
                    <Progress value={track.progress} className="h-2 bg-secondary" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-display text-xl font-bold text-foreground mb-6">Recent Activity</h2>
            <div className="glass rounded-2xl p-6">
              <div className="space-y-5">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground leading-snug">{item.action}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-accent font-bold">+{item.points} zEXZ</span>
                        <span className="text-xs text-muted-foreground">· {item.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
