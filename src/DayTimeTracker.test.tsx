import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DayTimeTracker from './DayTimeTracker';

describe('DayTimeTracker', () => {
  it('should render the main heading', () => {
    render(<DayTimeTracker />);
    expect(screen.getByText('Daily PH Time Tracker')).toBeInTheDocument();
  });

  it('should render all child components', () => {
    render(<DayTimeTracker />);
    
    // Check for button
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    
    // Check for text field
    const textbox = screen.getByRole('textbox');
    expect(textbox).toBeInTheDocument();
    
    // Check for time info
    expect(screen.getByText(/Current PH Time:/)).toBeInTheDocument();
    expect(screen.getByText(/Next Update:/)).toBeInTheDocument();
  });

  it('should render with proper container styling', () => {
    const { container } = render(<DayTimeTracker />);
    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveStyle({
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif',
    });
  });

  it('should display heading with correct styling', () => {
    render(<DayTimeTracker />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveStyle({
      textAlign: 'center',
      color: '#333',
    });
  });

  it('should render button and textbox with same value', async () => {
    render(<DayTimeTracker />);
    const button = screen.getByRole('button');
    const textbox = screen.getByRole('textbox') as HTMLInputElement;
    
    // Wait for values to load
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Both should have same value or both should be loading
    const buttonText = button.textContent;
    const textboxValue = textbox.value;
    
    if (buttonText !== 'Loading...') {
      expect(buttonText).toBe(textboxValue);
    }
  });
});
