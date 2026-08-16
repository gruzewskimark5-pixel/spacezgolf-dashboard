import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, Brain, Trophy, TrendingUp, Users, ChevronRight, Target, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const tracks = [
  { name: "Finance", icon: TrendingUp, color: "from-primary to-primary/60" },
  { name: "Psychology", icon: Brain, color: "from-accent to-accent/60" },
  { name: "Real Estate", icon: Target, color: "from-success to-success/60" },
  { name: "Entrepreneurship", icon: Sparkles, color: "from-primary to-accent" },
];

const stats = [
  { value: "12K+", label: "Active Learners" },
  { value: "50+", label: "Skill Modules" },
  { value: "98%", label: "Mastery Rate" },
  { value: "∞", label: "ZLevels" },
];

// ⚡ Bolt Optimization: Extract static array derivation to module level
// This prevents redundant array memory allocations and limits garbage collection overhead on every render.
const howItWorksSteps = [
  { icon: Brain, title: "Assess", desc: "Take the onboarding assessment to map your skill baseline." },
  { icon: Target, title: "Master", desc: "Complete lessons, submit projects, and prove mastery." },
  { icon: Trophy, title: "Level Up", desc: "Earn zEXZ points, climb ZLevels, and top the leaderboard." },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* ⚡ Bolt Optimization: Eagerly load the LCP image and set fetchPriority="high" to improve initial page load performance */}
          <img src={heroBg} alt="" loading="eager" fetchPriority="high" decoding="async" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="container relative z-10 mx-auto px-4 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Non-linear mastery-based learning</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight leading-tight mb-6">
              <span className="text-foreground">Level Up</span>
              <br />
              <span className="text-gradient">Your Mind</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Master real-world competencies through non-linear ZLevel progression.
              Earn zEXZ points, prove mastery, and unlock your potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="gradient-primary text-primary-foreground font-bold text-lg px-8 py-6 glow-box">
                  Start Your Journey
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/tracks">
                <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary text-lg px-8 py-6">
                  Explore Tracks
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-xl p-6 text-center">
                <div className="font-display text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tracks Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Skill <span className="text-primary">Tracks</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Choose your path. Master competencies. Earn rewards.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tracks.map((track, i) => (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to="/tracks" className="block group">
                  <div className="glass rounded-2xl p-8 hover:glow-box transition-all duration-300 h-full">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${track.color} flex items-center justify-center mb-6`}>
                      <track.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">{track.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">Master practical skills through project-based learning.</p>
                    <span className="text-primary text-sm font-medium group-hover:underline">
                      Explore →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              How It <span className="text-accent">Works</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {howItWorksSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl glass mx-auto mb-6 flex items-center justify-center glow-box">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="font-display text-sm text-primary mb-2">Step {i + 1}</div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Ready to <span className="text-gradient">Transform</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-10">
              Join thousands of learners building real competencies.
            </p>
            <Link to="/dashboard">
              <Button size="lg" className="gradient-primary text-primary-foreground font-bold text-lg px-10 py-6 glow-box">
                Start Now — It's Free
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-display text-sm font-bold text-foreground">zMindDumpZeu</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 zMindDumpZeu. All rights reserved.</p>
          <div className="flex gap-6">
            <Users className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
