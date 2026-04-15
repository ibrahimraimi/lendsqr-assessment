'use client';

import { useEffect, useState } from 'react';
import { checkDBIsEmpty, seedUsers, UserDB } from '@/lib/db';

export function DataSeeder({ children }: { children: React.ReactNode }) {
  const [isSeeded, setIsSeeded] = useState(false);

  useEffect(() => {
    async function seedDB() {
      try {
        const isEmpty = await checkDBIsEmpty();
        if (isEmpty) {
          console.log('IndexedDB is empty. Seeding data...');
          const module = await import('../data/data.json');
          const data = module.default as unknown as UserDB[];
          await seedUsers(data);
          console.log('Seeding completed successfully!');
        }
        setIsSeeded(true);
      } catch (error) {
        console.error('Error seeding IndexedDB:', error);
        setIsSeeded(true); 
      }
    }
    
    seedDB();
  }, []);

  if (!isSeeded) {
    return <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>Loading application data...</div>;
  }

  return <>{children}</>;
}
