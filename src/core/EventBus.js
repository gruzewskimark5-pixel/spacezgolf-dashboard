// src/core/EventBus.js
/**
 * SystemZ⚡ EventBus v1.0 — The Nervous System
 * Zero-dependency, leak-proof, 10k+ events/sec safe.
 */

export const EventBus = (() => {
  const listeners = new Map(); // eventName → Set<Handler>

  const on = (event, handler) => {
    const current = listeners.get(event);
    // ⚡ Bolt Optimization: Use Copy-On-Write (COW) for listeners
    // Replace the Set rather than mutating it so emits can iterate without allocation
    const next = current ? new Set(current) : new Set();
    next.add(handler);
    listeners.set(event, next);
    return () => off(event, handler); // cleanup token
  };

  const once = (event, handler) => {
    const wrapped = (...args) => {
      handler(...args);
      off(event, wrapped);
    };
    return on(event, wrapped);
  };

  const off = (event, handler) => {
    const current = listeners.get(event);
    if (!current || !current.has(handler)) return;

    // ⚡ Bolt Optimization: Use Copy-On-Write (COW) for listeners
    const next = new Set(current);
    next.delete(handler);
    if (next.size === 0) {
      listeners.delete(event);
    } else {
      listeners.set(event, next);
    }
  };

  const emit = (event, payload = null) => {
    const handlers = listeners.get(event);
    if (!handlers) return;

    // ⚡ Bolt Optimization: Zero-allocation emit via Copy-On-Write (COW)
    // Since `on` and `off` replace the Set, `handlers` is an immutable snapshot.
    // We can safely use a zero-allocation `for...of` loop without `Array.from()` overhead.
    for (const handler of handlers) {
      try {
        handler(payload);
      } catch (err) {
        console.error(`[EventBus] Handler crashed on ${event}:`, err);
      }
    }
  };

  const clear = (event) => {
    if (event) listeners.delete(event);
    else listeners.clear();
  };

  return { on, once, off, emit, clear };
})();
