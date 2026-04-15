import React, { useRef, useEffect } from 'react';

import { Icon } from '@/components/Icons';
import './ActionDropdown.scss';

interface ActionDropdownProps {
  isVisible: boolean;
  onClose: () => void;
  onViewDetails: () => void;
  onBlacklist: () => void;
  onActivate: () => void;
}

export const ActionDropdown: React.FC<ActionDropdownProps> = ({
  isVisible,
  onClose,
  onViewDetails,
  onBlacklist,
  onActivate,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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

  return (
    <div className="action-dropdown" ref={dropdownRef} onClick={(e) => e.stopPropagation()}>
      <button className="action-dropdown__item" onClick={() => { onViewDetails(); onClose(); }}>
        <Icon name="OptionEyeView" className="action-dropdown__icon" />
        <span>View Details</span>
      </button>
      <button className="action-dropdown__item" onClick={() => { onBlacklist(); onClose(); }}>
        <Icon name="OptionDeleteUser" className="action-dropdown__icon" />
        <span>Blacklist User</span>
      </button>
      <button className="action-dropdown__item" onClick={() => { onActivate(); onClose(); }}>
        <Icon name="OptionUserCheck" className="action-dropdown__icon" />
        <span>Activate User</span>
      </button>
    </div>
  );
};
