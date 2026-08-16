import { describe, it, expect } from 'vitest';
import { GlobalVitalsAdapter } from './GlobalVitalsAdapter.js';

describe('GlobalVitalsAdapter', () => {
  it('fromGolf correctly calculates valuePerStroke and zScore for R7 Quad', () => {
    const data = { totalStrokes: 71, holesPlayed: 18, playerValueScore: 92, efficiencyMultiplier: 1.15 };
    const clubData = { minidriverDistance: 268.01, minidriverDispersion: 3881, minidriverForgiveness: 8.2, minidriverOffTurf: 72 };

    const result = GlobalVitalsAdapter.fromGolf(data, clubData);

    expect(result.source_module).toBe('golf_engine');
    expect(result.domain_kpis.minidriver_distance).toBe(268.0);
    expect(result.domain_kpis.minidriver_dispersion).toBe(3881);
    expect(result.domain_kpis.minidriver_forgiveness).toBe(8.2);
    expect(result.domain_kpis.minidriver_offturf).toBe(72);

    // Manual calculation check
    // baseValuePerStroke = (92 * 1.15) / 71 = 1.49014
    // dispersionBonus = (5000 - 3881) / 1000 = 1.119
    // forgivenessBonus = 8.2 * 0.12 = 0.984
    // offTurfBonus = (72 / 100) * 0.35 = 0.252
    // total = 1.49014 + 1.119 + 0.984 + 0.252 = 3.84514
    expect(result.domain_kpis.valueperstroke).toBeCloseTo(3.8451, 4);

    // zScore = (3.8451 - 2.85) / 1.12 = 0.88848
    expect(result.domain_kpis.zscore).toBeCloseTo(0.8885, 4);
    expect(result.signal_status).toBe('yellow');
  });
});
