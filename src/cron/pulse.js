/**
 * SystemZ⚡ Pulse v3.0 — Mini-Driver Aware
 * Posts vitals to the Node.js API when configured and falls back to a
 * deterministic demo leaderboard for the static public site.
 */

import { EventBus } from '../core/EventBus.js';
import { GlobalVitalsAdapter } from '../adapters/GlobalVitalsAdapter.js';

const API_BASE_URL =
  (typeof window !== 'undefined' && window.API_BASE) ||
  import.meta.env.VITE_API_BASE_URL ||
  '';

let intervalId = null;
let cycle = 0;
let hasWarnedAboutApi = false;

const PRESETS = [
  {
    name: "TaylorMade R7 Quad",
    data: { totalStrokes: 71, holesPlayed: 18, playerValueScore: 92, efficiencyMultiplier: 1.15 },
    club: { minidriverDistance: 268.01, minidriverDispersion: 3881, minidriverForgiveness: 8.2, minidriverOffTurf: 72 }
  },
  {
    name: "Callaway Elyte Mini",
    data: { totalStrokes: 74, holesPlayed: 18, playerValueScore: 88, efficiencyMultiplier: 1.05 },
    club: { minidriverDistance: 255.5, minidriverDispersion: 4200, minidriverForgiveness: 8.8, minidriverOffTurf: 65 }
  },
  {
    name: "Titleist GT280",
    data: { totalStrokes: 72, holesPlayed: 18, playerValueScore: 90, efficiencyMultiplier: 1.10 },
    club: { minidriverDistance: 261.2, minidriverDispersion: 4050, minidriverForgiveness: 8.7, minidriverOffTurf: 70 }
  }
];

const generateMockData = () => {
  const preset = PRESETS[cycle % PRESETS.length];
  cycle++;

  const golfData = GlobalVitalsAdapter.fromGolf(preset.data, preset.club);
  golfData.source_module = `SPACEZGOLF (${preset.name})`;

  const reData = {
    source_module: "BLUE HORIZON",
    efficiency_coefficient: Number((0.85 + Math.random() * 0.1).toFixed(4)),
    domain_kpis: {
      zscore: Number((Math.random() * 2 - 1).toFixed(4))
    },
    signal_status: "green",
    system_timestamp: new Date().toISOString()
  };

  return [golfData, reData];
};

const demoLeaderboard = () => [
  {
    module: 'SPACEZGOLF',
    dominanceIndex: Number((93.4 + Math.sin(cycle / 2) * 1.2).toFixed(2)),
    efficiency: 0.934,
    zscore: 1.62,
    signal: 'green',
    timestamp: new Date().toISOString(),
    rank: 1,
  },
  {
    module: 'BLUE HORIZON',
    dominanceIndex: 87.6,
    efficiency: 0.876,
    zscore: 0.92,
    signal: 'green',
    timestamp: new Date().toISOString(),
    rank: 2,
  },
];

const publish = (leaderboard) => {
  if (Array.isArray(leaderboard) && leaderboard.length > 0) {
    EventBus.emit('leaderboard:updated', leaderboard);
    console.log('[Pulse] API leaderboard:', leaderboard[0]?.module, leaderboard[0]?.dominanceIndex);
  }
};

export const startPulse = (intervalMs = 3000) => {
  if (intervalId) clearInterval(intervalId);

  const tick = async () => {
    cycle++;

    if (!API_BASE_URL) {
      publish(demoLeaderboard());
      return;
    }

    try {
      const rawData = generateMockData();
      const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/v1/vitals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rawData),
      });

      if (!res.ok) throw new Error(`POST /v1/vitals returned ${res.status}`);

      const leaderboardRes = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/v1/leaderboard`);
      if (!leaderboardRes.ok) throw new Error(`GET /v1/leaderboard returned ${leaderboardRes.status}`);

      publish(await leaderboardRes.json());
    } catch (err) {
      if (!hasWarnedAboutApi) {
        console.warn('[Pulse] API unavailable; using demo leaderboard.', err.message);
        hasWarnedAboutApi = true;
      }
      publish(demoLeaderboard());
    }
  };

  tick();
  intervalId = setInterval(tick, intervalMs);
  return () => clearInterval(intervalId);
};
