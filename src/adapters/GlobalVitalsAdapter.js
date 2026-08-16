// src/adapters/GlobalVitalsAdapter.js — v3.0 Mini-Driver Edition

export const GlobalVitalsAdapter = {
  /**
   * Transforms raw golf performance data into SystemZ normalized metrics.
   *
   * @note STRATEGIC ALIGNMENT:
   * This adapter assumes input data is calibrated to "independent testing standards"
   * (e.g., Foresight GC4 launch monitor fidelity, Pro V1 ballistics).
   * See docs/STRATEGY_ALIGNMENT.md for full methodology.
   *
   * @param {Object} data - Player performance data (strokes, holes, PVS).
   * @param {Object} clubData - Equipment specific telemetry (mini-driver metrics).
   */
  fromGolf: (data, clubData = {}) => {  // clubData optional for mini-driver telemetry
    const {
      totalStrokes = 72,
      holesPlayed = 18,
      playerValueScore = 85,
      efficiencyMultiplier = 1.0,
      // NEW: mini-driver specific
      minidriverDistance = 0,
      minidriverDispersion = 9999,   // sq yd (lower = better)
      minidriverForgiveness = 0,     // /10
      minidriverOffTurf = 0          // %
    } = { ...data, ...clubData };

    const baseValuePerStroke = holesPlayed > 0
      ? (playerValueScore * efficiencyMultiplier) / totalStrokes
      : 0;

    // NEW: Club-adjusted value (dispersion & forgiveness directly reduce effective strokes)
    const dispersionBonus = Math.max(0, (5000 - minidriverDispersion) / 1000); // tighter = higher bonus
    const forgivenessBonus = minidriverForgiveness * 0.12;
    const offTurfBonus = (minidriverOffTurf / 100) * 0.35;

    // ⚡ Bolt Optimization: Avoid string allocation overhead in truncation
    // ⚡ Bolt Optimization: Replace Number(val.toFixed(n)) with Math.round(val * 10^n) / 10^n to avoid string allocation overhead
    const valuePerStroke = Math.round((baseValuePerStroke + dispersionBonus + forgivenessBonus + offTurfBonus) * 10000) / 10000;

    const zScore = (valuePerStroke - 2.85) / 1.12; // same normalization

    return {
      system_timestamp: new Date().toISOString(),
      source_module: "golf_engine",
      // ⚡ Bolt Optimization: Avoid string allocation overhead in truncation
      efficiency_coefficient: Math.round((efficiencyMultiplier * 0.87) * 10000) / 10000,
      efficiency_coefficient: Math.round(efficiencyMultiplier * 0.87 * 10000) / 10000,
      domain_kpis: {
        yieldpersqft: 0,
        valueperstroke: valuePerStroke,
        zscore: Math.round(zScore * 10000) / 10000,
        // NEW mini-driver KPIs (for neon table & leaderboard filters)
        minidriver_distance: Math.round(minidriverDistance * 10) / 10,
        minidriver_dispersion: Number(minidriverDispersion),
        minidriver_forgiveness: Math.round(minidriverForgiveness * 10) / 10,
        minidriver_offturf: Number(minidriverOffTurf)
      },
      signal_status: zScore >= 1.5 ? "green" : zScore >= 0 ? "yellow" : "red"
    };
  }
};
