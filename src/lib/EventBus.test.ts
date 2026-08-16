import { describe, it, expect, vi } from 'vitest';
import eventBus from './EventBus';

describe('EventBus', () => {
  it('should emit and listen to events', () => {
    const callback = vi.fn();
    eventBus.on('test-event', callback);
    eventBus.emit('test-event', { data: 'test' });
    expect(callback).toHaveBeenCalledWith({ data: 'test' });
  });

  it('should verify unsubscription', () => {
    const callback = vi.fn();
    eventBus.on('test-event-2', callback);
    eventBus.off('test-event-2', callback);
    eventBus.emit('test-event-2', { data: 'test' });
    expect(callback).not.toHaveBeenCalled();
  });
});
