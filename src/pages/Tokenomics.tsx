import { motion } from "framer-motion";
import { Shield, Lock, Activity, Globe, Scale, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ⚡ Bolt Optimization: Extract static array derivation to module level
// This prevents redundant array memory allocations and limits garbage collection overhead on every render.
const tokenAllocations = [
  { label: "Community / Player Rewards", value: "40%", desc: "Vested via oracle-gated emissions" },
  { label: "Liquidity", value: "25%", desc: "Raydium pool, locked" },
  { label: "Team", value: "15%", desc: "24-month linear vest, multisig" },
  { label: "Treasury", value: "10%", desc: "Governance reserve" },
  { label: "Ecosystem / LIV", value: "10%", desc: "Partnerships" },
];

const Tokenomics = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight mb-4">
            <span className="text-foreground">$HORIZON</span>{" "}
            <span className="text-gradient">Protocol</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl">
            Empire is verifiable permanence. Risk containment complete.
          </p>
        </div>

        {/* Security Checks Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <Card className="glass border-success/30">
            <CardHeader className="flex flex-row items-center gap-4">
              <Shield className="w-8 h-8 text-success" />
              <CardTitle>Mint Authority Revoked</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Post-migration SetAuthority to null. No further mints possible.
              </p>
              <div className="text-xs font-mono bg-background/50 p-2 rounded">
                Authority: <span className="text-success">NULL</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-success/30">
            <CardHeader className="flex flex-row items-center gap-4">
              <Lock className="w-8 h-8 text-success" />
              <CardTitle>Freeze Authority Revoked</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Token accounts cannot be frozen by any party.
              </p>
              <div className="text-xs font-mono bg-background/50 p-2 rounded">
                Freeze State: <span className="text-success">IMMUTABLE</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-success/30">
            <CardHeader className="flex flex-row items-center gap-4">
              <Activity className="w-8 h-8 text-success" />
              <CardTitle>Liquidity Locked</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                12 months via Raydium locker + 3-of-5 Gnosis Safe.
              </p>
              <div className="text-xs font-mono bg-background/50 p-2 rounded">
                Lock Status: <span className="text-success">ACTIVE</span>
              </div>
            </CardContent>
          </Card>

           <Card className="glass border-primary/30">
            <CardHeader className="flex flex-row items-center gap-4">
              <Scale className="w-8 h-8 text-primary" />
              <CardTitle>Utility Classification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Strictly for performance data access and green-fee mechanics.
              </p>
              <div className="text-xs font-mono bg-background/50 p-2 rounded">
                Risk: <span className="text-primary">LOW (UTILITY)</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Allocation */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold mb-8 text-center">Token Allocation</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tokenAllocations.map((item, i) => (
              <Card key={i} className="glass">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-gradient mb-2">{item.value}</div>
                  <div className="font-bold text-foreground mb-1">{item.label}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Oracle Section */}
        <div className="glass rounded-xl p-8 mb-16">
          <div className="flex items-center gap-4 mb-6">
            <Globe className="w-8 h-8 text-accent" />
            <h2 className="text-2xl font-display font-bold">Dominance Oracle Integration</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground mb-4">
                $HORIZON powers the first on-chain sports performance index. Every verified swing updates the global Dominance Oracle via Switchboard.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-success rounded-full" />
                  Real-time Telemetry Verification
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-success rounded-full" />
                  Deterministic Burn Logic
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-success rounded-full" />
                  Performance-Based Emissions
                </li>
              </ul>
            </div>
            <div className="bg-black/40 p-4 rounded-lg font-mono text-xs text-green-400 overflow-x-auto">
              <div className="mb-2">// Dominance Score Formula</div>
              <div>EFFICIENCY = (clubSpeed% * 0.25) + ...</div>
              <div>NORMALIZED_Z = (EFFICIENCY - 50) / 15</div>
              <div>INDEX = (EFFICIENCY * 0.65) + (Z * 0.35)</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
            <Button className="gradient-primary text-primary-foreground font-bold px-8 py-6 glow-box">
              <FileText className="mr-2 w-4 h-4" />
              View Audit Report (Arweave)
            </Button>
        </div>

      </motion.div>
    </div>
  );
};

export default Tokenomics;
