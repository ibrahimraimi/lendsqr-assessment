import { getAllUsers, getUserById, updateUser, UserDB } from './db';

export const api = {
  getUsers: async (): Promise<UserDB[]> => {
    // Artificial delay to simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 300));
    return await getAllUsers();
  },

  getUserDetails: async (id: string): Promise<UserDB | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const user = await getUserById(id);
    return user || null;
  },

  updateUserStatus: async (id: string, status: UserDB['status']): Promise<UserDB | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return await updateUser(id, { status });
  }
};
