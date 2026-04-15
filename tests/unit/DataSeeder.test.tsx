import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { DataSeeder } from '@/components/DataSeeder';
import * as db from '@/lib/db';

vi.mock('@/lib/db', () => ({
  checkDBIsEmpty: vi.fn(),
  seedUsers: vi.fn(),
}));

describe('DataSeeder Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (db.checkDBIsEmpty as any).mockReturnValue(new Promise(() => {})); // Never resolves
    render(<DataSeeder><div>Content</div></DataSeeder>);
    expect(screen.getByText(/Loading application data/i)).toBeInTheDocument();
  });

  it('seeds data if database is empty', async () => {
    (db.checkDBIsEmpty as any).mockResolvedValue(true);
    (db.seedUsers as any).mockResolvedValue(undefined);
    
    // Mock the dynamic import indirectly by mocking seedUsers which is called after import
    render(<DataSeeder><div>Application Content</div></DataSeeder>);
    
    await waitFor(() => {
      expect(db.checkDBIsEmpty).toHaveBeenCalled();
      expect(screen.getByText('Application Content')).toBeInTheDocument();
    });
  });

  it('skips seeding if database is not empty', async () => {
    (db.checkDBIsEmpty as any).mockResolvedValue(false);
    
    render(<DataSeeder><div>Application Content</div></DataSeeder>);
    
    await waitFor(() => {
      expect(db.checkDBIsEmpty).toHaveBeenCalled();
      expect(db.seedUsers).not.toHaveBeenCalled();
      expect(screen.getByText('Application Content')).toBeInTheDocument();
    });
  });
});
