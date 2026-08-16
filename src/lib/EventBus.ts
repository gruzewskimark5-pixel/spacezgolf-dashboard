// eslint-disable-next-line @typescript-eslint/no-explicit-any
type EventHandler<T = any> = (data: T) => void;

// ⚡ Bolt Optimization: Use Map and Set instead of Object and Array
// This reduces the `off` (removal) time complexity from O(N) to O(1) by avoiding
// `Array.filter` operations which instantiate new arrays on every detachment.
class EventBus {
  private events: Map<string, Set<EventHandler>>;

  constructor() {
    this.events = new Map();
  }

  on<T>(event: string, callback: EventHandler<T>): void {
    const current = this.events.get(event);
    // ⚡ Bolt Optimization: Use Copy-On-Write (COW) for listeners
    // Replace the Set rather than mutating it so emits can iterate without allocation
    const next = current ? new Set(current) : new Set();
    next.add(callback);
    this.events.set(event, next);
  }

  off<T>(event: string, callback: EventHandler<T>): void {
    const current = this.events.get(event);
    if (!current || !current.has(callback)) return;

    // ⚡ Bolt Optimization: Use Copy-On-Write (COW) for listeners
    const next = new Set(current);
    next.delete(callback);
    if (next.size === 0) {
      this.events.delete(event);
    } else {
      this.events.set(event, next);
    }
  }

  emit<T>(event: string, data: T): void {
    const handlers = this.events.get(event);
    if (!handlers) return;

    // ⚡ Bolt Optimization: Zero-allocation emit via Copy-On-Write (COW)
    // Since `on` and `off` replace the Set, `handlers` is an immutable snapshot.
    // We can safely use a zero-allocation `for...of` loop without `Array.from()` overhead.
    for (const handler of handlers) {
      handler(data);
    }
  }
}

const eventBus = new EventBus();
export default eventBus;
