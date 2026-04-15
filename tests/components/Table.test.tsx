import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Table } from '@/components/common/Table/Table';

describe('Table Component', () => {
  const columns = [
    { key: 'orgName', header: 'Organization' },
    { key: 'username', header: 'Username' },
    { key: 'email', header: 'Email' },
  ];

  const data = [
    { id: 1, orgName: 'Lendsqr', username: 'adedeji', email: 'adedeji@lendsqr.com' },
    { id: 2, orgName: 'Irorun', username: 'debby', email: 'debby@irorun.com' },
  ];

  const defaultProps = {
    columns,
    data,
    onFilterClick: vi.fn(),
    onActionClick: vi.fn(),
    onStatusChange: vi.fn(),
  };

  it('renders table headers correctly', () => {
    render(<Table {...defaultProps} />);
    expect(screen.getByText('Organization')).toBeInTheDocument();
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
  });

  it('renders data rows correctly', () => {
    render(<Table {...defaultProps} />);
    expect(screen.getByText('adedeji')).toBeInTheDocument();
    expect(screen.getByText('debby')).toBeInTheDocument();
    expect(screen.getByText('adedeji@lendsqr.com')).toBeInTheDocument();
  });

  it('shows empty state when no data and no filteredUsers is provided (based on data length)', () => {
    render(<Table {...defaultProps} data={[]} />);
    expect(screen.getByText(/No records found matching your selection/i)).toBeInTheDocument();
  });

  it('toggles filter dropdown when header content is clicked', () => {
    render(<Table {...defaultProps} />);
    const headerContent = screen.getAllByText('Organization')[0].closest('.table__header-content');
    
    fireEvent.click(headerContent!);
    expect(defaultProps.onFilterClick).toHaveBeenCalled();
  });

  it('toggles action dropdown when action button is clicked', () => {
    render(<Table {...defaultProps} />);
    const actionButtons = screen.getAllByRole('button').filter(btn => btn.className.includes('table__action-btn'));
    
    fireEvent.click(actionButtons[0]);
    // The ActiveActionRowId should be set, which renders the ActionDropdown
    expect(screen.getByText('View Details')).toBeInTheDocument();
  });
});
