import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Icon } from '@/components/Icons';

describe('Icon Component', () => {
  it('renders an image with the correct alt text', () => {
    render(<Icon name="Users" alt="Users Icon" />);
    const icon = screen.getByAltText('Users Icon');
    expect(icon).toBeInTheDocument();
    expect(icon.tagName).toBe('IMG');
  });

  it('uses the icon name as default alt text if none provided', () => {
    render(<Icon name="BadgePercent" />);
    expect(screen.getByAltText('BadgePercent')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Icon name="Home" className="custom-icon-class" />);
    const icon = screen.getByRole('img');
    expect(icon).toHaveClass('custom-icon-class');
  });
});
