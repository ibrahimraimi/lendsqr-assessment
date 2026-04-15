'use client';

import { UserProvider } from '@/context/UserContext';
import { DataSeeder } from '@/components/DataSeeder';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DataSeeder>
      <UserProvider>
        {children}
      </UserProvider>
    </DataSeeder>
  );
}
