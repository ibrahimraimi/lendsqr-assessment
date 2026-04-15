"use client";

import React from "react";
import { useRouter } from "next/navigation";

import { Icon } from "@/components/Icons";
import { useUsers } from "@/context/UserContext";
import { Table } from "@/components/common/Table/Table";
import { Badge } from "@/components/common/Badge/Badge";
import type { BadgeStatus } from "@/components/common/Badge/Badge";
import { Pagination } from "@/components/common/Pagination/Pagination";

import "./page.scss";

const Users: React.FC = () => {
  const router = useRouter();
  const {
    paginatedUsers,
    totalUsers,
    currentPage,
    usersPerPage,
    setCurrentPage,
    setUsersPerPage,
    filterByCriteria,
    resetFilters,
    updateUserStatus,
    orgOptions,
    statusOptions,
    stats,
  } = useUsers();

  const handleActionClick = (row: any) => {
    router.push(`/dashboard/users/${row.id}`);
  };

  const columns = [
    { key: "orgName", header: "Organization" },
    { key: "username", header: "Username" },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone Number" },
    { key: "dateJoined", header: "Date Joined" },
    {
      key: "status",
      header: "Status",
      render: (value: string) => <Badge status={value as BadgeStatus} />,
    },
  ];

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  return (
    <div className="users-page">
      <h1 className="users-page__title">Users</h1>

      <div className="users-page__stats">
        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--users">
            <Icon name="TwoUsersDashboard" alt="Users" />
          </div>
          <p className="stat-card__label">USERS</p>
          <h2 className="stat-card__value">{formatNumber(stats.total)}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--active">
            <Icon name="UsersDashboard" alt="Active Users" />
          </div>
          <p className="stat-card__label">ACTIVE USERS</p>
          <h2 className="stat-card__value">{formatNumber(stats.active)}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--loans">
            <Icon name="LoanDashboard" alt="Users with Loans" />
          </div>
          <p className="stat-card__label">USERS WITH LOANS</p>
          <h2 className="stat-card__value">{formatNumber(stats.loans)}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--savings">
            <Icon name="MoneyDashboard" alt="Users with Savings" />
          </div>
          <p className="stat-card__label">USERS WITH SAVINGS</p>
          <h2 className="stat-card__value">{formatNumber(stats.savings)}</h2>
        </div>
      </div>

      <div className="users-page__table-wrapper">
        <Table
          columns={columns}
          data={paginatedUsers}
          onFilter={filterByCriteria}
          onReset={resetFilters}
          onFilterClick={() => {}}
          onActionClick={handleActionClick}
          onStatusChange={(row, status) =>
            updateUserStatus(row.id, status as any)
          }
          filterOptions={{
            organizations: orgOptions,
            statuses: statusOptions,
          }}
        />
      </div>
      <Pagination
        totalItems={totalUsers}
        itemsPerPage={usersPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setUsersPerPage}
      />
    </div>
  );
};

export default Users;
