// src/ui/neon-scorecard.js
import { EventBus } from '../core/EventBus.js';

let cleanup = null;

// Mock function to simulate hashing telemetry
const sha256_of_telemetry = async (data) => {
    // In a real app this would be a proper hash
    return '0x' + Math.random().toString(16).substr(2, 64);
};

export const setupNeonScorecard = () => {
  if (cleanup) cleanup(); // safety net

  const updateNeon = async (leaderboard) => {
    const winner = leaderboard[0];
    if (!winner) return;

    document.getElementById('dominance-module').textContent = winner.module || '—';
    const domIndex = winner.dominanceIndex?.toFixed(2) || '0.00';
    document.getElementById('dominance-index').textContent = domIndex;

    // Simulate Oracle Push (frontend side trigger as requested)
    // "Frontend / PWA integration (auto after every mint)"
    // We'll simulate this "mint" or "update" event here when leaderboard updates
    try {
        const telemetryHash = await sha256_of_telemetry(winner);
        console.log(`[Oracle] Pushing Dominance ${domIndex} to Switchboard...`);

        await fetch('https://spacezgolf-api-v1.onrender.com/api/push-to-switchboard', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dominance: domIndex, telemetryHash })
        });
    } catch (err) {
        console.warn('[Oracle] Push failed (likely due to mock env):', err);
    }

    // neon flash, color shifts, etc. go here
  };

  cleanup = EventBus.on('leaderboard:updated', updateNeon);
  return cleanup;
};
