/**
 * SystemZ⚡ zScoreBoard v3.2 (Mini-Driver Aware)
 * Dominance Index = 65% EC + 35% normalized Z
 */

const normalizeZ = (z) => Math.max(0, Math.min(1, (z + 3) / 6));

export const zScoreBoard = (vitalsArray) => {
  return vitalsArray
    .map(v => {
      const normZ = normalizeZ(v.domain_kpis.zscore);
      // ⚡ Bolt Optimization: Avoid string allocation overhead in truncation
      // ⚡ Bolt Optimization: Replace Number(val.toFixed(n)) with Math.round(val * 10^n) / 10^n to avoid string allocation overhead
      const dominanceIndex = Math.round((v.efficiency_coefficient * 0.65 + normZ * 0.35) * 10000) / 10000;

      return {
        module: v.source_module.includes("golf_engine") || v.source_module.includes("SPACEZGOLF") ? "SPACEZGOLF" : "BLUE HORIZON",
        ec: v.efficiency_coefficient,
        z: v.domain_kpis.zscore,
        dominanceIndex,
        signal: v.signal_status,
        timestamp: v.system_timestamp,
        // Pass through mini-driver KPIs
        minidriver_distance: v.domain_kpis.minidriver_distance,
        minidriver_dispersion: v.domain_kpis.minidriver_dispersion,
        minidriver_forgiveness: v.domain_kpis.minidriver_forgiveness,
        minidriver_offturf: v.domain_kpis.minidriver_offturf
      };
    })
    .sort((a, b) => b.dominanceIndex - a.dominanceIndex);
};
