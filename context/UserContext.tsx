'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

import { api } from '@/lib/api';
import type { UserDB } from '@/lib/db';

export type User = UserDB;

interface UserContextType {
  users: User[];
  filteredUsers: User[];
  paginatedUsers: User[];
  totalUsers: number;
  loading: boolean;
  searchTerm: string;
  currentPage: number;
  usersPerPage: number;
  setSearchTerm: (term: string) => void;
  setCurrentPage: (page: number) => void;
  setUsersPerPage: (count: number) => void;
  updateUserStatus: (userId: string, status: User['status']) => void;
  filterByCriteria: (criteria: any) => void;
  resetFilters: () => void;
  orgOptions: string[];
  statusOptions: string[];
  stats: {
    total: number;
    active: number;
    loans: number;
    savings: number;
  };
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(100);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    loans: 0,
    savings: 0
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const dbUsers = await api.getUsers();
        
        setUsers(dbUsers);
        setFilteredUsers(dbUsers);

        const totalCount = dbUsers.length;
        const activeCount = dbUsers.filter(u => u.status === 'Active').length;
        const loansCount = dbUsers.filter(u => u.education && u.education.loanRepayment > 0).length;
        const savingsCount = dbUsers.filter(u => {
          const income = u.education?.monthlyIncome || '';
          return income.includes('400,000') || income.includes('600,000');
        }).length;

        setStats({
          total: totalCount,
          active: activeCount,
          loans: loansCount,
          savings: savingsCount
        });
      } catch (err) {
        console.error('Failed to fetch users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Filter based on global search term
  useEffect(() => {
    if (loading) return;
    
    const timeout = setTimeout(() => {
      const filtered = users.filter(user => 
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm) ||
        user.orgName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
      setCurrentPage(1); 
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchTerm, users, loading]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * usersPerPage;
    return filteredUsers.slice(startIndex, startIndex + usersPerPage);
  }, [filteredUsers, currentPage, usersPerPage]);

  const updateUserStatus = async (userId: string, status: User['status']) => {
    try {
      await api.updateUserStatus(userId, status);
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
    } catch (err) {
      console.error('Failed to update user status:', err);
    }
  };

  const filterByCriteria = (criteria: any) => {
    const filtered = users.filter((user) => {
      const matchOrg = !criteria.org || user.orgName === criteria.org;
      const matchUsername = !criteria.username || user.username.toLowerCase().includes(criteria.username.toLowerCase());
      const matchEmail = !criteria.email || user.email.toLowerCase().includes(criteria.email.toLowerCase());
      const matchPhone = !criteria.phone || user.phone.includes(criteria.phone);
      const matchStatus = !criteria.status || user.status.toLowerCase() === criteria.status.toLowerCase();
      const matchDate = !criteria.date || user.dateJoined.includes(criteria.date);

      return matchOrg && matchUsername && matchEmail && matchPhone && matchStatus && matchDate;
    });
    setFilteredUsers(filtered);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilteredUsers(users);
    setSearchTerm('');
    setCurrentPage(1);
  };

  return (
    <UserContext.Provider value={{
      users,
      filteredUsers,
      paginatedUsers,
      totalUsers: filteredUsers.length,
      loading,
      searchTerm,
      currentPage,
      usersPerPage,
      setSearchTerm,
      setCurrentPage,
      setUsersPerPage,
      updateUserStatus,
      filterByCriteria,
      resetFilters,
      orgOptions: Array.from(new Set(users.map(u => u.orgName))).sort(),
      statusOptions: ['Active', 'Inactive', 'Pending', 'Blacklisted'],
      stats
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};
