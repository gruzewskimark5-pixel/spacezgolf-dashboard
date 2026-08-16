import { useEffect } from 'react';
import eventBus from '../lib/EventBus';

export const useNeonScorecardDemo = () => {
  useEffect(() => {
    // Simulate real-time updates for the NeonScorecard
    const generateUpdate = () => {
      const signals = ['green', 'yellow', 'red'] as const;
      const modules = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Omega'];

      const newEntries = modules.map(m => ({
        module: `Module ${m}`,
        ec: 0.8 + Math.random() * 0.2, // Random EC between 0.8 and 1.0
        z: (Math.random() * 4) - 2,    // Random Z between -2 and 2
        dominanceIndex: Math.random() * 100,
        signal: signals[Math.floor(Math.random() * signals.length)]
      })).sort((a, b) => b.dominanceIndex - a.dominanceIndex);

      eventBus.emit('leaderboard:updated', newEntries);
    };

    // Initial update
    generateUpdate();

    const interval = setInterval(generateUpdate, 5000);

    return () => clearInterval(interval);
  }, []);
};
