import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getAllUsers, getUserById, updateUser, checkDBIsEmpty, seedUsers } from '@/lib/db';
import * as idb from 'idb';

vi.mock('idb', () => ({
  openDB: vi.fn(),
}));

describe('Database Logic (db.ts)', () => {
  const mockUser: any = { 
    id: '1', 
    username: 'testuser', 
    email: 'test@example.com',
    orgName: 'Lendsqr',
    fullName: 'Test User',
    phone: '08012345678',
    dateJoined: '2023-01-01',
    status: 'Active',
    tier: 1,
    accountNumber: '1234567890',
    bank: 'Zenith',
  };
  
  const mockDb = {
    getAll: vi.fn(),
    get: vi.fn(),
    put: vi.fn(),
    count: vi.fn(),
    transaction: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (idb.openDB as any).mockResolvedValue(mockDb);
    // Ensure window is defined for tests
    global.window = {} as any;
  });

  it('getAllUsers returns all users from the store', async () => {
    mockDb.getAll.mockResolvedValue([mockUser]);
    const users = await getAllUsers();
    expect(users).toEqual([mockUser]);
    expect(mockDb.getAll).toHaveBeenCalledWith('users');
  });

  it('getUserById returns a single user', async () => {
    mockDb.get.mockResolvedValue(mockUser);
    const user = await getUserById('1');
    expect(user).toEqual(mockUser);
    expect(mockDb.get).toHaveBeenCalledWith('users', '1');
  });

  it('updateUser merges updates and saves to the store', async () => {
    mockDb.get.mockResolvedValue(mockUser);
    mockDb.put.mockResolvedValue(undefined);
    
    const result = await updateUser('1', { username: 'newname' });
    
    expect(result).toEqual({ ...mockUser, username: 'newname' });
    expect(mockDb.put).toHaveBeenCalledWith('users', { ...mockUser, username: 'newname' });
  });

  it('checkDBIsEmpty returns true if count is 0', async () => {
    mockDb.count.mockResolvedValue(0);
    const isEmpty = await checkDBIsEmpty();
    expect(isEmpty).toBe(true);
  });

  it('checkDBIsEmpty returns false if count > 0', async () => {
    mockDb.count.mockResolvedValue(5);
    const isEmpty = await checkDBIsEmpty();
    expect(isEmpty).toBe(false);
  });

  it('seedUsers puts all users in a transaction', async () => {
    const mockStore = { put: vi.fn() };
    const mockTx = {
      objectStore: vi.fn().mockReturnValue(mockStore),
      done: Promise.resolve(),
    };
    mockDb.transaction.mockReturnValue(mockTx);

    await seedUsers([mockUser]);

    expect(mockDb.transaction).toHaveBeenCalledWith('users', 'readwrite');
    expect(mockStore.put).toHaveBeenCalledWith(mockUser);
  });
});
