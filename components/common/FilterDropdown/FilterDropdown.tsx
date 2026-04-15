import React, { useState, useRef, useEffect } from 'react';

import { Icon } from '@/components/Icons';
import './FilterDropdown.scss';

interface FilterDropdownProps {
  isVisible: boolean;
  onClose: () => void;
  onFilter: (data: any) => void;
  onReset: () => void;
  organizations?: string[];
  statuses?: string[];
  style?: React.CSSProperties;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  isVisible,
  onClose,
  onFilter,
  onReset,
  organizations = [],
  statuses = [],
  style,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    org: '',
    username: '',
    email: '',
    date: '',
    phone: '',
    status: '',
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (target && typeof target.closest === 'function' && target.closest('.table__header-content')) {
        return;
      }
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        onClose();
      }
    };

    if (isVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter(formData);
  };

  const handleReset = () => {
    setFormData({
      org: '',
      username: '',
      email: '',
      date: '',
      phone: '',
      status: '',
    });
    onReset();
  };

  return (
    <div className="filter-dropdown" style={style} ref={dropdownRef} onClick={(e) => e.stopPropagation()}>
      <form onSubmit={handleSubmit}>
        <div className="filter-dropdown__field">
          <label htmlFor="filter-org">Organization</label>
          <div className="filter-dropdown__select-wrapper">
            <select id="filter-org" name="org" value={formData.org} onChange={handleChange}>
              <option value="">Select</option>
              {organizations.map((org) => (
                <option key={org} value={org}>
                  {org}
                </option>
              ))}
            </select>
            <Icon name="ChevronDown" className="filter-dropdown__select-icon" />
          </div>
        </div>

        <div className="filter-dropdown__field">
          <label htmlFor="filter-username">Username</label>
          <input
            id="filter-username"
            type="text"
            name="username"
            placeholder="User"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="filter-dropdown__field">
          <label htmlFor="filter-email">Email</label>
          <input
            id="filter-email"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="filter-dropdown__field">
          <label htmlFor="filter-date">Date</label>
          <div className="filter-dropdown__input-wrapper">
            <input
              id="filter-date"
              type="text"
              name="date"
              placeholder="Date"
              value={formData.date}
              onChange={handleChange}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => (e.target.type = 'text')}
            />
            <Icon name="Calendar" className="filter-dropdown__input-icon" />
          </div>
        </div>

        <div className="filter-dropdown__field">
          <label htmlFor="filter-phone">Phone Number</label>
          <input
            id="filter-phone"
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="filter-dropdown__field">
          <label htmlFor="filter-status">Status</label>
          <div className="filter-dropdown__select-wrapper">
            <select id="filter-status" name="status" value={formData.status} onChange={handleChange}>
              <option value="">Select</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <Icon name="ChevronDown" className="filter-dropdown__select-icon" />
          </div>
        </div>

        <div className="filter-dropdown__actions">
          <button type="button" className="filter-dropdown__btn filter-dropdown__btn--reset" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="filter-dropdown__btn filter-dropdown__btn--filter">
            Filter
          </button>
        </div>
      </form>
    </div>
  );
};
