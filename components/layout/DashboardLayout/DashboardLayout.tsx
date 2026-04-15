import React from 'react';
import { Navbar } from '../Navbar/Navbar';
import { Sidebar } from '../Sidebar/Sidebar';
import './DashboardLayout.scss';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-layout__content">
        <Sidebar />
        <main className="dashboard-layout__main">
          {children}
        </main>
      </div>
    </div>
  );
};
