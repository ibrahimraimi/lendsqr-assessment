'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icon } from "@/components/Icons";
import "./Sidebar.scss";

const NavLink = ({ href, children, exact = false }: { href: string; children: React.ReactNode; exact?: boolean }) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname?.startsWith(href);
  
  return (
    <Link href={href} className={`sidebar__item ${isActive ? "sidebar__item--active" : ""}`}>
      {children}
    </Link>
  );
};

export const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__menu">
        <div className="sidebar__org-switcher">
          <Icon name="Briefcase" className="sidebar__icon" />
          <span>Switch Organization</span>
          <Icon name="ChevronDown" className="sidebar__icon-dropdown" />
        </div>

        <NavLink href="/dashboard" exact>
          <Icon name="Home" className="sidebar__icon" />
          <span>Dashboard</span>
        </NavLink>

        <div className="sidebar__section">
          <h4 className="sidebar__section-title">CUSTOMERS</h4>
          <NavLink href="/dashboard/users">
            <Icon name="UserFriends" className="sidebar__icon" />
            <span>Users</span>
          </NavLink>
          <NavLink href="/dashboard/guarantors">
            <Icon name="Users" className="sidebar__icon" />
            <span>Guarantors</span>
          </NavLink>
          <NavLink href="/dashboard/loans">
            <Icon name="Moneybag" className="sidebar__icon" />
            <span>Loans</span>
          </NavLink>
          <NavLink href="/dashboard/decision-models">
            <Icon name="Handshake" className="sidebar__icon" />
            <span>Decision Models</span>
          </NavLink>
          <NavLink href="/dashboard/savings">
            <Icon name="PiggyBank" className="sidebar__icon" />
            <span>Savings</span>
          </NavLink>
          <NavLink href="/dashboard/loan-requests">
            <Icon name="MoneyHand" className="sidebar__icon" />
            <span>Loan Requests</span>
          </NavLink>
          <NavLink href="/dashboard/whitelist">
            <Icon name="UserCheck" className="sidebar__icon" />
            <span>Whitelist</span>
          </NavLink>
          <NavLink href="/dashboard/karma">
            <Icon name="UserTimes" className="sidebar__icon" />
            <span>Karma</span>
          </NavLink>
        </div>

        <div className="sidebar__section">
          <h4 className="sidebar__section-title">BUSINESSES</h4>
          <NavLink href="/dashboard/organization">
            <Icon name="Briefcase" className="sidebar__icon" />
            <span>Organization</span>
          </NavLink>
          <NavLink href="/dashboard/loan-products">
            <Icon name="MoneyHand" className="sidebar__icon" />
            <span>Loan Products</span>
          </NavLink>
          <NavLink href="/dashboard/savings-products">
            <Icon name="Bank" className="sidebar__icon" />
            <span>Savings Products</span>
          </NavLink>
          <NavLink href="/dashboard/fees-and-charges">
            <Icon name="Coins" className="sidebar__icon" />
            <span>Fees and Charges</span>
          </NavLink>
          <NavLink href="/dashboard/transactions">
            <Icon name="Transaction" className="sidebar__icon" />
            <span>Transactions</span>
          </NavLink>
          <NavLink href="/dashboard/services">
            <Icon name="Galaxy" className="sidebar__icon" />
            <span>Services</span>
          </NavLink>
          <NavLink href="/dashboard/service-account">
            <Icon name="UserCog" className="sidebar__icon" />
            <span>Service Account</span>
          </NavLink>
          <NavLink href="/dashboard/settlements">
            <Icon name="Scroll" className="sidebar__icon" />
            <span>Settlements</span>
          </NavLink>
          <NavLink href="/dashboard/reports">
            <Icon name="ChartBar" className="sidebar__icon" />
            <span>Reports</span>
          </NavLink>
        </div>

        <div className="sidebar__section">
          <h4 className="sidebar__section-title">SETTINGS</h4>
          <NavLink href="/dashboard/preferences">
            <Icon name="Sliders" className="sidebar__icon" />
            <span>Preferences</span>
          </NavLink>
          <NavLink href="/dashboard/fees-and-pricing">
            <Icon name="BadgePercent" className="sidebar__icon" />
            <span>Fees and Pricing</span>
          </NavLink>
          <NavLink href="/dashboard/audit-logs">
            <Icon name="Clipboard" className="sidebar__icon" />
            <span>Audit Logs</span>
          </NavLink>
        </div>

        <div className="sidebar__footer">
          <div className="sidebar__item sidebar__item--logout">
            <Icon name="UserTimes" className="sidebar__icon" />
            <span>Logout</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
