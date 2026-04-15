import React from 'react';
import './Badge.scss';

export type BadgeStatus = 'Active' | 'Inactive' | 'Pending' | 'Blacklisted';

interface BadgeProps {
  status: BadgeStatus;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  const modifier = status.toLowerCase();
  
  return (
    <span className={`badge badge--${modifier} ${className}`}>
      {status}
    </span>
  );
};
