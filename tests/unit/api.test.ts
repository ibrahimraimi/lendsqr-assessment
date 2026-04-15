import { describe, it, expect, vi, beforeEach } from 'vitest';
import { api } from '@/lib/api';
import * as db from '@/lib/db';

vi.mock('@/lib/db', () => ({
  getAllUsers: vi.fn(),
  getUserById: vi.fn(),
  updateUser: vi.fn(),
}));

describe('API Wrapper (api.ts)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  it('getUsers calls getAllUsers with delay', async () => {
    const mockUsers = [{ id: '1', username: 'test' }];
    (db.getAllUsers as any).mockResolvedValue(mockUsers);
    
    const promise = api.getUsers();
    vi.runAllTimers();
    const result = await promise;
    
    expect(result).toEqual(mockUsers);
    expect(db.getAllUsers).toHaveBeenCalled();
  });

  it('getUserDetails calls getUserById with delay', async () => {
    const mockUser = { id: '1', username: 'test' };
    (db.getUserById as any).mockResolvedValue(mockUser);
    
    const promise = api.getUserDetails('1');
    vi.runAllTimers();
    const result = await promise;
    
    expect(result).toEqual(mockUser);
    expect(db.getUserById).toHaveBeenCalledWith('1');
  });

  it('updateUserStatus calls updateUser with delay', async () => {
    const mockUser = { id: '1', status: 'Active' };
    (db.updateUser as any).mockResolvedValue(mockUser);
    
    const promise = api.updateUserStatus('1', 'Active');
    vi.runAllTimers();
    const result = await promise;
    
    expect(result).toEqual(mockUser);
    expect(db.updateUser).toHaveBeenCalledWith('1', { status: 'Active' });
  });
});
