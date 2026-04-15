import { openDB, DBSchema, IDBPDatabase } from 'idb';

export interface UserDB {
  id: string;
  orgName: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  dateJoined: string;
  status: 'Active' | 'Inactive' | 'Pending' | 'Blacklisted';
  tier: number;
  accountNumber: string;
  bank: string;
  profile: {
    bvn: string;
    gender: string;
    maritalStatus: string;
    children: string;
    typeOfResidence: string;
  };
  education: {
    levelOfEducation: string;
    employmentStatus: string;
    sectorOfEmployment: string;
    durationOfEmployment: string;
    officeEmail: string;
    monthlyIncome: string;
    loanRepayment: number;
  };
  socials: {
    twitter: string;
    facebook: string;
    instagram: string;
  };
  guarantor: {
    fullName: string;
    phone: string;
    email: string;
    relationship: string;
  };
}

interface LendsqrDB extends DBSchema {
  users: {
    key: string;
    value: UserDB;
    indexes: {
      'by-email': string;
      'by-username': string;
      'by-status': string;
    };
  };
}

let dbPromise: Promise<IDBPDatabase<LendsqrDB>> | null = null;
const isBrowser = typeof window !== 'undefined';

export async function initDB() {
  if (!isBrowser) return null; // Prevent SSR errors
  
  if (!dbPromise) {
    dbPromise = openDB<LendsqrDB>('lendsqr-db', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('users')) {
          const store = db.createObjectStore('users', { keyPath: 'id' });
          store.createIndex('by-email', 'email');
          store.createIndex('by-username', 'username');
          store.createIndex('by-status', 'status');
        }
      },
    });
  }
  return dbPromise;
}

export async function getAllUsers(): Promise<UserDB[]> {
  const db = await initDB();
  if (!db) return [];
  return db.getAll('users');
}

export async function getUserById(id: string): Promise<UserDB | undefined> {
  const db = await initDB();
  if (!db) return undefined;
  return db.get('users', id);
}

export async function updateUser(id: string, updates: Partial<UserDB>): Promise<UserDB | null> {
  const db = await initDB();
  if (!db) return null;
  const user = await db.get('users', id);
  if (!user) return null;
  
  const updatedUser: UserDB = { ...user, ...updates };
  await db.put('users', updatedUser);
  return updatedUser;
}

export async function checkDBIsEmpty(): Promise<boolean> {
  const db = await initDB();
  if (!db) return true; // Pretend empty in SSR
  const count = await db.count('users');
  return count === 0;
}

export async function seedUsers(users: UserDB[]): Promise<void> {
  const db = await initDB();
  if (!db) return;
  
  const tx = db.transaction('users', 'readwrite');
  const store = tx.objectStore('users');
  
  for (const user of users) {
    await store.put(user);
  }
  
  await tx.done;
}
