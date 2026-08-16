import { expect, test, describe } from 'vitest';
import { zScoreBoard } from './zScoreBoard.js';

describe('zScoreBoard', () => {
  test('correctly maps and sorts vitals including mini-driver fields', () => {
    const vitals = [
      {
        source_module: 'SPACEZGOLF (R7 Quad)',
        efficiency_coefficient: 1.0,
        domain_kpis: {
          zscore: 1.5,
          minidriver_distance: 268.0,
          minidriver_dispersion: 3881,
          minidriver_forgiveness: 8.2
        },
        signal_status: 'green',
        system_timestamp: '2025-01-01T00:00:00Z'
      },
      {
        source_module: 'BLUE HORIZON',
        efficiency_coefficient: 0.9,
        domain_kpis: {
          zscore: 0.5
        },
        signal_status: 'green',
        system_timestamp: '2025-01-01T00:00:01Z'
      }
    ];

    const results = zScoreBoard(vitals);

    expect(results.length).toBe(2);
    expect(results[0].module).toBe('SPACEZGOLF');
    expect(results[0].minidriver_distance).toBe(268.0);
    expect(results[1].module).toBe('BLUE HORIZON');
    expect(results[0].dominanceIndex).toBeGreaterThan(results[1].dominanceIndex);
  });
});
