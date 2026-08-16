// src/core/StateStore.js
/**
 * SystemZ⚡ StateStore (Stub/Recreated)
 * Immutable snapshots of the system state.
 */

let state = {
  vitals: {} // Keyed by source_module
};

export const StateStore = {
  get: () => ({ ...state, vitals: { ...state.vitals } }),
  getAll: () => Object.values(state.vitals),
  update: (vitalsArray) => {
    const updated = { ...state.vitals };
    // ⚡ Bolt Optimization: Replace forEach with a traditional for loop
    // to eliminate closure allocation and callback execution overhead.
    for (let i = 0; i < vitalsArray.length; i++) {
      const v = vitalsArray[i];
      updated[v.source_module] = v;
    }
    state = { vitals: updated, lastUpdated: Date.now() };
    return state;
  },
  reset: () => {
    state = { vitals: {} };
  }
};
