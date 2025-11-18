import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RandomTextField from '../components/RandomTextField';

describe('RandomTextField', () => {
  it('should render with the provided value', () => {
    render(<RandomTextField value={1234} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input).toHaveValue('1234');
  });

  it('should display empty string when value is null', () => {
    render(<RandomTextField value={null} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input).toHaveValue('');
  });

  it('should be read-only', () => {
    render(<RandomTextField value={5678} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('readonly');
  });

  it('should render label text', () => {
    render(<RandomTextField value={1234} />);
    expect(screen.getByText('Daily Random Number:')).toBeInTheDocument();
  });

  it('should have correct input type', () => {
    render(<RandomTextField value={9999} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'text');
  });
});
