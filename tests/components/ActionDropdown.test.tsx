import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ActionDropdown } from '@/components/common/ActionDropdown/ActionDropdown';

describe('ActionDropdown Component', () => {
  const defaultProps = {
    isVisible: true,
    onClose: vi.fn(),
    onViewDetails: vi.fn(),
    onBlacklist: vi.fn(),
    onActivate: vi.fn(),
  };

  it('renders correctly when visible', () => {
    render(<ActionDropdown {...defaultProps} />);
    expect(screen.getByText('View Details')).toBeInTheDocument();
    expect(screen.getByText('Blacklist User')).toBeInTheDocument();
    expect(screen.getByText('Activate User')).toBeInTheDocument();
  });

  it('renders nothing when not visible', () => {
    render(<ActionDropdown {...defaultProps} isVisible={false} />);
    expect(screen.queryByText('View Details')).not.toBeInTheDocument();
  });

  it('calls onViewDetails and onClose when View Details is clicked', () => {
    render(<ActionDropdown {...defaultProps} />);
    fireEvent.click(screen.getByText('View Details'));
    expect(defaultProps.onViewDetails).toHaveBeenCalled();
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('calls onBlacklist and onClose when Blacklist User is clicked', () => {
    render(<ActionDropdown {...defaultProps} />);
    fireEvent.click(screen.getByText('Blacklist User'));
    expect(defaultProps.onBlacklist).toHaveBeenCalled();
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('calls onActivate and onClose when Activate User is clicked', () => {
    render(<ActionDropdown {...defaultProps} />);
    fireEvent.click(screen.getByText('Activate User'));
    expect(defaultProps.onActivate).toHaveBeenCalled();
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('calls onClose when clicking outside', () => {
    render(<ActionDropdown {...defaultProps} />);
    fireEvent.mouseDown(document);
    expect(defaultProps.onClose).toHaveBeenCalled();
  });
});
