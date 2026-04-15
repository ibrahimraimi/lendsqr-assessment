import React from 'react';

import { Icon } from '@/components/Icons';
import './Select.scss';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { label: string; value: string }[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  className = '',
  ...props
}) => {
  return (
    <div className={`select-group ${className}`}>
      {label && <label className="select-group__label">{label}</label>}
      <div className="select-group__wrapper">
        <select className="select-group__input" {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="select-group__icon">
          <Icon name="Dropdown" alt="dropdown" />
        </span>
      </div>
    </div>
  );
};
