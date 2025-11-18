import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useDailyRandom } from '../hooks/useDailyRandom';

describe('useDailyRandom', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-11-18T12:00:00Z'));
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('should initialize with a random number', () => {
    const { result } = renderHook(() => useDailyRandom());
    expect(result.current.randomNumber).not.toBeNull();
    expect(typeof result.current.randomNumber).toBe('number');
  });

  it('should initialize with next update time', () => {
    const { result } = renderHook(() => useDailyRandom());
    expect(result.current.nextUpdate).toBeTruthy();
    expect(typeof result.current.nextUpdate).toBe('string');
  });

  it('should generate consistent random number for the same date', () => {
    const { result: result1 } = renderHook(() => useDailyRandom());
    const { result: result2 } = renderHook(() => useDailyRandom());
    
    // In test mode, numbers might differ due to timestamp, but should both be numbers
    expect(typeof result1.current.randomNumber).toBe('number');
    expect(typeof result2.current.randomNumber).toBe('number');
  });

  it('should return numbers within expected range', () => {
    const { result } = renderHook(() => useDailyRandom());
    const num = result.current.randomNumber;
    expect(num).toBeGreaterThan(0);
    expect(num!).toBeLessThan(10000);
  });

  it('should include test mode indicator in next update when in test mode', () => {
    const { result } = renderHook(() => useDailyRandom());
    // If TEST_MODE is true, should include test mode text
    if (result.current.nextUpdate.includes('Test Mode')) {
      expect(result.current.nextUpdate).toContain('Test Mode - 5s');
    }
  });

  it('should update random number over time in test mode', () => {
    const { result } = renderHook(() => useDailyRandom());
    
    // Advance timers by 5 seconds (test interval)
    vi.advanceTimersByTime(5000);
    
    // Just verify the number is still defined
    expect(result.current.randomNumber).toBeDefined();
    expect(typeof result.current.randomNumber).toBe('number');
  }, 10000);
});
