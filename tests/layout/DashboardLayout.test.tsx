import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DashboardLayout } from '@/components/layout/DashboardLayout/DashboardLayout';

vi.mock('@/components/layout/Navbar/Navbar', () => ({
  Navbar: () => <div data-testid="navbar">Navbar</div>
}));
vi.mock('@/components/layout/Sidebar/Sidebar', () => ({
  Sidebar: () => <div data-testid="sidebar">Sidebar</div>
}));

describe('DashboardLayout Component', () => {
  it('renders Navbar, Sidebar and children', () => {
    render(
      <DashboardLayout>
        <div data-testid="child">Main Content</div>
      </DashboardLayout>
    );
    
    expect(screen.getByTestId('navbar')).toBeInTheDocument();
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByText('Main Content')).toBeInTheDocument();
  });
});
