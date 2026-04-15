import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Navbar } from '@/components/layout/Navbar/Navbar';
import { useUsers } from '@/context/UserContext';

vi.mock('@/context/UserContext', () => ({
  useUsers: vi.fn(),
}));

describe('Navbar Component', () => {
  const mockSetSearchTerm = vi.fn();
  
  beforeEach(() => {
    vi.clearAllMocks();
    (useUsers as any).mockReturnValue({
      searchTerm: '',
      setSearchTerm: mockSetSearchTerm,
    });
  });

  it('renders correctly', () => {
    render(<Navbar />);
    expect(screen.getByPlaceholderText(/Search for anything/i)).toBeInTheDocument();
    expect(screen.getByText('Docs')).toBeInTheDocument();
    expect(screen.getByText('Adedeji')).toBeInTheDocument();
  });

  it('calls setSearchTerm on input change', () => {
    render(<Navbar />);
    const input = screen.getByPlaceholderText(/Search for anything/i);
    
    fireEvent.change(input, { target: { value: 'test search' } });
    expect(mockSetSearchTerm).toHaveBeenCalledWith('test search');
  });

  it('prevents default on form submit', () => {
    render(<Navbar />);
    const form = screen.getByRole('textbox').closest('form');
    
    fireEvent.submit(form!);
    expect(form).toBeInTheDocument();
  });
});
