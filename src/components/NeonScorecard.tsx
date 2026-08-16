import React, { useEffect, useState } from 'react';
import eventBus from '../lib/EventBus';
import { cn } from '../lib/utils';
import { Trophy, Target, ArrowUpRight, Shield } from 'lucide-react';

interface Entry {
  module: string;
  ec: number;
  z: number;
  dominanceIndex: number;
  signal: 'green' | 'yellow' | 'red';
  // Mini-driver specific KPIs
  minidriver_distance?: number;
  minidriver_dispersion?: number;
  minidriver_forgiveness?: number;
  minidriver_offturf?: number;
}

interface ScorecardItemProps {
  entry: Entry;
  index: number;
  isWinner: boolean;
  shouldFlash: boolean;
  getSignalClass: (signal: string) => string;
  getSignalLabel: (signal: string) => string;
}

// ⚡ Bolt Optimization: Extracted to React.memo component and derived shouldFlash prop
// to prevent non-winner items from re-rendering during the flash animation.
const ScorecardItem = React.memo(({ entry, index, isWinner, shouldFlash, getSignalClass, getSignalLabel }: ScorecardItemProps) => {
  const isGolf = entry.module.includes('SPACEZGOLF');

  return (
    <div
      className={cn(
        "relative flex flex-col p-4 rounded-lg border transition-all duration-300",
        isWinner ? "bg-white/5 border-white/20" : "bg-black/20 border-white/10",
        shouldFlash && "animate-pulse ring-2 ring-white/50"
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-4">
          <div className={cn(
            "flex items-center justify-center w-10 h-10 rounded-full font-bold font-mono text-lg border",
            isWinner ? "bg-yellow-500/20 text-yellow-500 border-yellow-500/50" : "bg-gray-800 text-gray-400 border-gray-700"
          )}>
            {index + 1 < 10 ? `0${index + 1}` : index + 1}
          </div>

          <div>
            <h3 className="font-bold text-white text-lg tracking-wide">{entry.module}</h3>
            <div className="flex gap-3 text-xs font-mono text-gray-400 mt-1">
              <span>EC: <span className="text-gray-300">{entry.ec.toFixed(4)}</span></span>
              <span>Z: <span className="text-gray-300">{entry.z.toFixed(4)}</span></span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold font-mono text-white mb-1">
            {entry.dominanceIndex.toFixed(4)}
          </div>
          <div className={cn(
            "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border",
            getSignalClass(entry.signal)
          )}>
            {getSignalLabel(entry.signal)}
          </div>
        </div>
      </div>

      {/* Mini-Driver Stats Section */}
      {isGolf && entry.minidriver_distance && (
        <div className="mt-2 pt-3 border-t border-white/5 grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center p-2 rounded bg-white/5">
            <ArrowUpRight className="w-3 h-3 text-blue-400 mb-1" />
            <span className="text-[10px] text-gray-500 uppercase">Dist</span>
            <span className="text-xs font-bold text-white">{entry.minidriver_distance}y</span>
          </div>
          <div className="flex flex-col items-center p-2 rounded bg-white/5">
            <Target className="w-3 h-3 text-red-400 mb-1" />
            <span className="text-[10px] text-gray-500 uppercase">Disp</span>
            <span className="text-xs font-bold text-white">{entry.minidriver_dispersion}</span>
          </div>
          <div className="flex flex-col items-center p-2 rounded bg-white/5">
            <Shield className="w-3 h-3 text-green-400 mb-1" />
            <span className="text-[10px] text-gray-500 uppercase">Forg</span>
            <span className="text-xs font-bold text-white">{entry.minidriver_forgiveness}</span>
          </div>
        </div>
      )}

      {isWinner && (
        <div className="absolute -top-2 -right-2">
          <Trophy className="w-6 h-6 text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
        </div>
      )}
    </div>
  );
});

ScorecardItem.displayName = 'ScorecardItem';

// ⚡ Bolt Optimization: Wrap NeonScorecard with React.memo()
// Since NeonScorecard manages its own state via the event bus and receives no props,
// this prevents it from unnecessarily re-rendering whenever its parent component updates.
const NeonScorecard: React.FC = React.memo(() => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('--:--:--');
  const [isFlashing, setIsFlashing] = useState(false);

  useEffect(() => {
    let timeoutId: number | undefined;

    const handleUpdate = (leaderboard: Entry[]) => {
      setEntries(leaderboard);
      setLastUpdated(new Date().toLocaleTimeString());
      setIsFlashing(true);

      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => setIsFlashing(false), 600);
    };

    eventBus.on('leaderboard:updated', handleUpdate);

    return () => {
      eventBus.off('leaderboard:updated', handleUpdate);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Memoized so it can be safely passed to child React.memo components
  const getSignalLabel = React.useCallback((signal: string) => {
    switch (signal) {
      case 'green':
        return '▲ PEAK';
      case 'yellow':
        return '~ NOMINAL';
      case 'red':
        return '▼ WEAK';
      default:
        return '';
    }
  }, []);

  // Memoized so it can be safely passed to child React.memo components
  const getSignalClass = React.useCallback((signal: string) => {
    switch (signal) {
      case 'green':
        return 'text-green-500 border-green-500/50 bg-green-500/10';
      case 'yellow':
        return 'text-yellow-500 border-yellow-500/50 bg-yellow-500/10';
      case 'red':
        return 'text-red-500 border-red-500/50 bg-red-500/10';
      default:
        return 'text-gray-500 border-gray-500/50';
    }
  }, []);

  // Only render top 2 ranks as specified
  const topEntries = entries.slice(0, 2);

  if (topEntries.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground border border-dashed rounded-lg">
        Waiting for leaderboard data...
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-black/80 p-6 rounded-xl border border-white/10 shadow-xl backdrop-blur-sm neon-container">
      <div className="flex justify-between items-center mb-4 text-xs text-gray-400 font-mono">
        <span>LIVE RANKING (MINI-DRIVER v3.0)</span>
        <span className="last-updated">Updated: {lastUpdated}</span>
      </div>

      <div className="space-y-4">
        {topEntries.map((entry, index) => {
          const isWinner = index === 0;
          return (
            <ScorecardItem
              key={entry.module}
              entry={entry}
              index={index}
              isWinner={isWinner}
              shouldFlash={isWinner && isFlashing}
              getSignalClass={getSignalClass}
              getSignalLabel={getSignalLabel}
            />
          );
        })}
      </div>
    </div>
  );
});

NeonScorecard.displayName = 'NeonScorecard';

export default NeonScorecard;
