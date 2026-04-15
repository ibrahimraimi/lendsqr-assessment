import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { FilterDropdown } from '@/components/common/FilterDropdown/FilterDropdown';

describe('FilterDropdown Component', () => {
  const organizations = ['Org 1', 'Org 2'];
  const statuses = ['Active', 'Inactive'];
  const defaultProps = {
    isVisible: true,
    onClose: vi.fn(),
    onFilter: vi.fn(),
    onReset: vi.fn(),
    organizations,
    statuses,
  };

  it('renders correctly when visible', () => {
    render(<FilterDropdown {...defaultProps} />);
    expect(screen.getByText('Organization')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('User')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Phone Number')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('renders nothing when not visible', () => {
    render(<FilterDropdown {...defaultProps} isVisible={false} />);
    expect(screen.queryByText('Organization')).not.toBeInTheDocument();
  });

  it('calls onFilter with form data on submit', () => {
    render(<FilterDropdown {...defaultProps} />);
    
    fireEvent.change(screen.getByPlaceholderText('User'), { target: { value: 'testuser', name: 'username' } });
    fireEvent.change(screen.getByRole('combobox', { name: /status/i }), { target: { value: 'Active', name: 'status' } });
    
    fireEvent.submit(screen.getByRole('button', { name: /filter/i }));
    
    expect(defaultProps.onFilter).toHaveBeenCalledWith(expect.objectContaining({
      username: 'testuser',
      status: 'Active',
    }));
  });

  it('calls onReset when reset button is clicked', () => {
    render(<FilterDropdown {...defaultProps} />);
    fireEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(defaultProps.onReset).toHaveBeenCalled();
  });

  it('calls onClose when clicking outside', () => {
    render(<FilterDropdown {...defaultProps} />);
    fireEvent.mouseDown(document);
    expect(defaultProps.onClose).toHaveBeenCalled();
  });
});
