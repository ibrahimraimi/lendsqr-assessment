import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Pagination } from '@/components/common/Pagination/Pagination';

describe('Pagination Component', () => {
  const defaultProps = {
    totalItems: 100,
    itemsPerPage: 10,
    currentPage: 1,
    onPageChange: vi.fn(),
    onItemsPerPageChange: vi.fn(),
  };

  it('renders correctly with initial props', () => {
    render(<Pagination {...defaultProps} />);
    expect(screen.getByText('out of 100')).toBeInTheDocument();
    expect(screen.getByText('1')).toHaveClass('pagination__page--active');
  });

  it('calls onPageChange when a page number is clicked', () => {
    render(<Pagination {...defaultProps} />);
    fireEvent.click(screen.getByText('2'));
    expect(defaultProps.onPageChange).toHaveBeenCalledWith(2);
  });

  it('calls onPageChange when next arrow is clicked', () => {
    render(<Pagination {...defaultProps} />);
    const nextButton = screen.getAllByRole('button')[screen.getAllByRole('button').length - 1];
    fireEvent.click(nextButton);
    expect(defaultProps.onPageChange).toHaveBeenCalledWith(2);
  });

  it('disables previous button on the first page', () => {
    render(<Pagination {...defaultProps} />);
    const prevButton = screen.getAllByRole('button')[0];
    expect(prevButton).toBeDisabled();
  });

  it('calls onItemsPerPageChange when select value changes', () => {
    render(<Pagination {...defaultProps} />);
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '20' } });
    expect(defaultProps.onItemsPerPageChange).toHaveBeenCalledWith(20);
  });

  it('renders ellipsis for many pages', () => {
    render(<Pagination {...defaultProps} totalItems={200} currentPage={1} />);
    expect(screen.getByText('...')).toBeInTheDocument();
  });
});
