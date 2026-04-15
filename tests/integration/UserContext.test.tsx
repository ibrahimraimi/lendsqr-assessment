import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { UserProvider, useUsers } from '@/context/UserContext';
import { api } from '@/lib/api';

vi.mock('@/lib/api', () => ({
  api: {
    getUsers: vi.fn(),
    updateUserStatus: vi.fn(),
  },
}));

const TestComponent = () => {
  const { users, filteredUsers, loading, totalUsers, searchTerm, setSearchTerm, filterByCriteria, resetFilters } = useUsers();
  
  if (loading) return <div data-testid="loading">Loading...</div>;
  
  return (
    <div>
      <div data-testid="total">{totalUsers}</div>
      <div data-testid="search">{searchTerm}</div>
      <button onClick={() => setSearchTerm('test')}>Set Search</button>
      <button onClick={() => filterByCriteria({ org: 'Lendsqr' })}>Filter Org</button>
      <button onClick={() => resetFilters()}>Reset</button>
      <ul>
        {filteredUsers.map(u => <li key={u.id}>{u.username}</li>)}
      </ul>
    </div>
  );
};

describe('UserContext Integration', () => {
  const mockUsers = [
    { id: '1', username: 'user1', email: 'u1@test.com', phone: '123', orgName: 'Lendsqr', status: 'Active', dateJoined: '2023-01-01' },
    { id: '2', username: 'user2', email: 'u2@test.com', phone: '456', orgName: 'Irorun', status: 'Inactive', dateJoined: '2023-01-01' },
  ];

  const waitDebounce = () => new Promise(resolve => setTimeout(resolve, 500));

  beforeEach(() => {
    vi.restoreAllMocks();
    (api.getUsers as any).mockResolvedValue(mockUsers);
    (api.updateUserStatus as any).mockResolvedValue({ id: '1', status: 'Blacklisted' });
  });

  it('fetches users and calculates stats initially', async () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    expect(screen.getByTestId('loading')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId('loading')).not.toBeInTheDocument();
    }, { timeout: 3000 });

    expect(screen.getByTestId('total').textContent).toBe('2');
    expect(screen.getByText('user1')).toBeInTheDocument();
  });

  it('filters users by global search term with debounce', async () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    await waitFor(() => expect(screen.queryByTestId('loading')).not.toBeInTheDocument());

    await act(async () => {
      fireEvent.click(screen.getByText('Set Search'));
    });
    
    await waitDebounce();

    await waitFor(() => {
      expect(screen.getByTestId('search').textContent).toBe('test');
    });
  });

  it('filters users by specific criteria', async () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    await waitFor(() => expect(screen.queryByTestId('loading')).not.toBeInTheDocument());

    await act(async () => {
      fireEvent.click(screen.getByText('Filter Org'));
    });

    await waitDebounce();

    await waitFor(() => {
      expect(screen.getByTestId('total').textContent).toBe('1');
      expect(screen.getByText('user1')).toBeInTheDocument();
      expect(screen.queryByText('user2')).not.toBeInTheDocument();
    });
  });

  it('resets filters correctly', async () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    await waitFor(() => expect(screen.queryByTestId('loading')).not.toBeInTheDocument());

    await act(async () => {
      fireEvent.click(screen.getByText('Filter Org'));
    });
    await waitDebounce();
    await waitFor(() => expect(screen.getByTestId('total').textContent).toBe('1'));

    await act(async () => {
      fireEvent.click(screen.getByText('Reset'));
    });
    await waitDebounce();
    await waitFor(() => {
      expect(screen.getByTestId('total').textContent).toBe('2');
    });
  });
});
