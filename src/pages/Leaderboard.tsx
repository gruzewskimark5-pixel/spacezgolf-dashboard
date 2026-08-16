import { motion } from "framer-motion";
import { Trophy, Zap, Medal, Crown } from "lucide-react";
import NeonScorecard from "../components/NeonScorecard";
import { useNeonScorecardDemo } from "../hooks/useNeonScorecardDemo";

const leaderboardData = [
  { rank: 1, name: "Sarah K.", zlevel: 12, points: 28400, streak: 45 },
  { rank: 2, name: "Marcus T.", zlevel: 11, points: 25100, streak: 38 },
  { rank: 3, name: "Ayesha R.", zlevel: 10, points: 22800, streak: 52 },
  { rank: 4, name: "James L.", zlevel: 9, points: 19500, streak: 21 },
  { rank: 5, name: "Nina P.", zlevel: 8, points: 17200, streak: 33 },
  { rank: 6, name: "David W.", zlevel: 8, points: 15900, streak: 14 },
  { rank: 7, name: "Elena M.", zlevel: 7, points: 14100, streak: 29 },
  { rank: 8, name: "Chris B.", zlevel: 7, points: 12800, streak: 17 },
  { rank: 9, name: "Fatima A.", zlevel: 6, points: 11500, streak: 25 },
  { rank: 10, name: "Jordan H.", zlevel: 5, points: 9800, streak: 11 },
];

// ⚡ Bolt Optimization: Extract static array derivation to module level
// This prevents redundant array memory allocations and limits garbage collection overhead on every render.
const topPodiumData = [leaderboardData[1], leaderboardData[0], leaderboardData[2]];

const rankIcon = (rank: number) => {
  if (rank === 1) return <Crown className="w-5 h-5 text-accent" />;
  if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
  if (rank === 3) return <Medal className="w-5 h-5 text-accent/70" />;
  return <span className="text-sm text-muted-foreground font-display font-bold w-5 text-center">{rank}</span>;
};

const Leaderboard = () => {
  useNeonScorecardDemo();

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <Trophy className="w-12 h-12 text-accent mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Leader<span className="text-accent">board</span>
          </h1>
          <p className="text-muted-foreground">Top learners ranked by zEXZ points and mastery.</p>
        </motion.div>

        {/* Neon Scorecard Integration */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-12"
        >
          <h2 className="text-xl font-display font-bold text-foreground mb-4 text-center">Live Module Ranking</h2>
          <NeonScorecard />
        </motion.div>

        {/* Top 3 podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-10"
        >
          {topPodiumData.map((user, i) => {
            const isFirst = i === 1;
            return (
              <div
                key={user.rank}
                className={`glass rounded-2xl p-6 text-center ${isFirst ? "glow-gold -mt-4" : ""}`}
              >
                <div className={`w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center ${isFirst ? "gradient-gold" : "bg-secondary"}`}>
                  <span className="font-display font-bold text-lg text-primary-foreground">
                    {user.name.charAt(0)}
                  </span>
                </div>
                <div className="font-display text-sm font-bold text-foreground">{user.name}</div>
                <div className="text-xs text-muted-foreground mb-2">ZLevel {user.zlevel}</div>
                <div className="font-display text-lg font-bold text-accent">{user.points.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">zEXZ</div>
              </div>
            );
          })}
        </motion.div>

        {/* Full list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden"
        >
          {leaderboardData.map((user, i) => (
            <div
              key={user.rank}
              className={`flex items-center gap-4 px-6 py-4 ${i !== leaderboardData.length - 1 ? "border-b border-border" : ""} hover:bg-secondary/30 transition-colors`}
            >
              <div className="w-8 flex justify-center">{rankIcon(user.rank)}</div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <span className="font-display text-sm font-bold text-foreground">{user.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-foreground text-sm">{user.name}</div>
                <div className="text-xs text-muted-foreground">ZLevel {user.zlevel} · {user.streak} day streak</div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-accent font-display font-bold text-sm">
                  <Zap className="w-3.5 h-3.5" />
                  {user.points.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;
