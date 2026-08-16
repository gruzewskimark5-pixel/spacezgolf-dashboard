// src/core/dominanceOracle.js — deployed as on-chain verifier
export const calculateDominance = (metrics) => {
  const {
    clubSpeedPercentile,     // 0-100 vs global biome dataset
    carryEfficiency,         // actual_carry / expected_carry (MyGolfSpy baseline)
    spinEfficiency,          // optimal_spin_range compliance
    consistencyScore,        // std_dev of 10 rounds (inverse)
    multiplayerWinRate       // 0-100 from Supabase battle ledger
  } = metrics;

  const EFFICIENCY = (clubSpeedPercentile * 0.25) +
                     (carryEfficiency * 0.30) +
                     (spinEfficiency * 0.20) +
                     (consistencyScore * 0.15) +
                     (multiplayerWinRate * 0.10);

  const NORMALIZED_Z = (EFFICIENCY - 50) / 15; // mean 50, std 15 for 0-100 scaling

  return Math.min(100, Math.max(0,
    (EFFICIENCY * 0.65) + (NORMALIZED_Z * 0.35)
  )).toFixed(2);
};
