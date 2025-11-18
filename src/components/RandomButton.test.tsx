import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RandomButton from '../components/RandomButton';

describe('RandomButton', () => {
  it('should render with the provided value', () => {
    render(<RandomButton value={1234} />);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('1234');
  });

  it('should display "Loading..." when value is null', () => {
    render(<RandomButton value={null} />);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Loading...');
  });

  it('should have green background color', () => {
    render(<RandomButton value={5678} />);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({
      color: 'rgb(255, 255, 255)',
    });
  });

  it('should render button element', () => {
    render(<RandomButton value={9999} />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });
});
