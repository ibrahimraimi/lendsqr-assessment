import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from '@/components/common/Badge/Badge';

describe('Badge Component', () => {
  it('renders correctly with Active status', () => {
    render(<Badge status="Active" />);
    const badgeElement = screen.getByText(/Active/i);
    expect(badgeElement).toBeInTheDocument();
    expect(badgeElement).toHaveClass('badge--active');
  });

  it('renders correctly with Inactive status', () => {
    render(<Badge status="Inactive" />);
    const badgeElement = screen.getByText(/Inactive/i);
    expect(badgeElement).toBeInTheDocument();
    expect(badgeElement).toHaveClass('badge--inactive');
  });

  it('renders correctly with Pending status', () => {
    render(<Badge status="Pending" />);
    const badgeElement = screen.getByText(/Pending/i);
    expect(badgeElement).toBeInTheDocument();
    expect(badgeElement).toHaveClass('badge--pending');
  });

  it('renders correctly with Blacklisted status', () => {
    render(<Badge status="Blacklisted" />);
    const badgeElement = screen.getByText(/Blacklisted/i);
    expect(badgeElement).toBeInTheDocument();
    expect(badgeElement).toHaveClass('badge--blacklisted');
  });

  it('applies custom className when provided', () => {
    render(<Badge status="Active" className="custom-class" />);
    const badgeElement = screen.getByText(/Active/i);
    expect(badgeElement).toHaveClass('custom-class');
  });
});
