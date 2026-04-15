'use client';

import React from 'react';
import Link from 'next/link';

import { Icon } from '@/components/Icons';
import { useUsers } from '@/context/UserContext';
import profileImage from '@/assets/images/lendsqr-profile-image.png';

import './Navbar.scss';

export const Navbar: React.FC = () => {
  const { searchTerm, setSearchTerm } = useUsers();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <nav className="navbar">
      <div className="navbar__left">
        <Link href="/" className="navbar__logo">
          <Icon name="Logo" alt="Lendsqr Logo" />
        </Link>
      </div>

      <form className="navbar__search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for anything"
          className="navbar__search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="navbar__search-btn">
          <Icon name="Search" alt="Search" />
        </button>
      </form>

      <div className="navbar__right">
        <a href="#docs" className="navbar__docs">
          Docs
        </a>
        <button className="navbar__notification">
          <Icon name="NotificationBell" alt="Notifications" />
        </button>
        <div className="navbar__profile">
          <img
            src={profileImage.src}
            alt="User Avatar"
            className="navbar__avatar"
          />
          <span className="navbar__username">Adedeji</span>
          <Icon name="Dropdown" className="navbar__dropdown-icon" />
        </div>
      </div>
    </nav>
  );
};
