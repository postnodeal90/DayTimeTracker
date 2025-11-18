import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import TimeInfo from '../components/TimeInfo';

describe('TimeInfo', () => {
  beforeEach(() => {
    // Mock Date to ensure consistent test results
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-11-18T12:00:00Z'));
  });

  it('should render next update time', () => {
    const nextUpdate = 'Nov 19, 2025, 12:00 AM';
    render(<TimeInfo nextUpdate={nextUpdate} />);
    expect(screen.getByText(/Next Update:/)).toBeInTheDocument();
    expect(screen.getByText(nextUpdate, { exact: false })).toBeInTheDocument();
  });

  it('should display current PH time label', () => {
    render(<TimeInfo nextUpdate="Tomorrow" />);
    expect(screen.getByText(/Current PH Time:/)).toBeInTheDocument();
  });

  it('should render both time info paragraphs', () => {
    render(<TimeInfo nextUpdate="Test Update Time" />);
    const paragraphs = screen.getAllByText(/:/);
    expect(paragraphs.length).toBeGreaterThanOrEqual(2);
  });

  it('should have correct container styling', () => {
    const { container } = render(<TimeInfo nextUpdate="Test" />);
    const infoDiv = container.firstChild as HTMLElement;
    expect(infoDiv).toHaveStyle({
      backgroundColor: '#e3f2fd',
      color: '#1976d2',
    });
  });

  it('should render with test mode indicator', () => {
    const nextUpdate = '12:00:05 PM (Test Mode - 5s)';
    render(<TimeInfo nextUpdate={nextUpdate} />);
    expect(screen.getByText(/Test Mode - 5s/, { exact: false })).toBeInTheDocument();
  });
});
