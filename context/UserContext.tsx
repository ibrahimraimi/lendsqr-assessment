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
  const [activeCriteria, setActiveCriteria] = useState<any>(null);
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

  // Consolidated filtering (global search + criteria)
  useEffect(() => {
    if (loading) return;
    
    const timeout = setTimeout(() => {
      let result = [...users];

      // Apply Global Search
      if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        result = result.filter(user => 
          user.username.toLowerCase().includes(lowerSearch) ||
          user.email.toLowerCase().includes(lowerSearch) ||
          user.phone.includes(searchTerm) ||
          user.orgName.toLowerCase().includes(lowerSearch)
        );
      }

      // Apply Criteria Filters
      if (activeCriteria) {
        result = result.filter((user) => {
          const matchOrg = !activeCriteria.org || user.orgName === activeCriteria.org;
          const matchUsername = !activeCriteria.username || user.username.toLowerCase().includes(activeCriteria.username.toLowerCase());
          const matchEmail = !activeCriteria.email || user.email.toLowerCase().includes(activeCriteria.email.toLowerCase());
          const matchPhone = !activeCriteria.phone || user.phone.includes(activeCriteria.phone);
          const matchStatus = !activeCriteria.status || user.status.toLowerCase() === activeCriteria.status.toLowerCase();
          const matchDate = !activeCriteria.date || user.dateJoined.includes(activeCriteria.date);

          return matchOrg && matchUsername && matchEmail && matchPhone && matchStatus && matchDate;
        });
      }

      setFilteredUsers(result);
      setCurrentPage(1); 
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchTerm, activeCriteria, users, loading]);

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
    setActiveCriteria(criteria);
  };

  const resetFilters = () => {
    setActiveCriteria(null);
    setSearchTerm('');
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
