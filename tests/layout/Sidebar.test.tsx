import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { usePathname } from 'next/navigation';

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(),
}));

describe('Sidebar Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all section titles', () => {
    (usePathname as any).mockReturnValue('/dashboard');
    render(<Sidebar />);
    expect(screen.getByText('CUSTOMERS')).toBeInTheDocument();
    expect(screen.getByText('BUSINESSES')).toBeInTheDocument();
    expect(screen.getByText('SETTINGS')).toBeInTheDocument();
  });

  it('highlights the active link correctly', () => {
    (usePathname as any).mockReturnValue('/dashboard/users');
    render(<Sidebar />);
    
    const usersLink = screen.getByText('Users').closest('a');
    expect(usersLink).toHaveClass('sidebar__item--active');
  });

  it('renders common links', () => {
    (usePathname as any).mockReturnValue('/dashboard');
    render(<Sidebar />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Loans')).toBeInTheDocument();
    expect(screen.getByText('Savings')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });
});
