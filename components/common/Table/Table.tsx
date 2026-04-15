import React, { useState, useRef } from 'react';

import { Icon } from '@/components/Icons';
import { FilterDropdown } from '@/components/common/FilterDropdown/FilterDropdown';
import { ActionDropdown } from '@/components/common/ActionDropdown/ActionDropdown';

import './Table.scss';

interface Column {
  key: string;
  header: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  onFilterClick?: () => void;
  onActionClick?: (row: any) => void;
  onFilter?: (criteria: any) => void;
  onReset?: () => void;
  onStatusChange?: (row: any, status: string) => void;
  filterOptions?: {
    organizations: string[];
    statuses: string[];
  };
}

export const Table: React.FC<TableProps> = ({
  columns,
  data,
  onFilterClick,
  onActionClick,
  onFilter,
  onReset,
  onStatusChange,
  filterOptions,
}) => {
  const [showFilter, setShowFilter] = useState(false);
  const [filterPos, setFilterPos] = useState({ top: 0, left: 0 });
  const [activeActionRowId, setActiveActionRowId] = useState<number | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleFilterToggle = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!showFilter && wrapperRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      setFilterPos({
        top: rect.bottom - wrapperRect.top + 10,
        left: rect.left - wrapperRect.left
      });
    }
    setShowFilter(!showFilter);
    if (onFilterClick) onFilterClick();
  };

  const handleFilterSubmit = (criteria: any) => {
    if (onFilter) {
      onFilter(criteria);
    }
    setShowFilter(false);
  };

  const handleFilterReset = () => {
    if (onReset) {
      onReset();
    }
    setShowFilter(false);
  };
  return (
    <div className="table-wrapper" style={{ position: 'relative' }} ref={wrapperRef}>
      <FilterDropdown 
        isVisible={showFilter} 
        onClose={() => setShowFilter(false)}
        onFilter={handleFilterSubmit}
        onReset={handleFilterReset}
        organizations={filterOptions?.organizations}
        statuses={filterOptions?.statuses}
        style={{ top: filterPos.top, left: filterPos.left, position: 'absolute' }}
      />
      <div className="table-container">
        <table className="table">
          <thead className="table__head">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="table__header-cell">
                  <div className="table__header-content" onClick={handleFilterToggle}>
                    {col.header}
                    <Icon name="FilterResults" className="table__filter-icon" />
                  </div>
                </th>
              ))}
            {/* Empty th for action menu */}
            {onActionClick && (
              <th className="table__header-cell" style={{ width: "40px" }}></th>
            )}
          </tr>
        </thead>
        <tbody className="table__body">
          {data.length === 0 ? (
            <tr className="table__row table__row--empty">
              <td 
                colSpan={columns.length + (onActionClick ? 1 : 0)} 
                className="table__cell table__cell--empty"
              >
                <div className="table__empty-state">
                  <p>No records found matching your selection.</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx} className="table__row">
                {columns.map((col) => (
                  <td key={col.key} className="table__cell">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {onActionClick && (
                  <td className="table__cell table__cell--action">
                    <button
                      className="table__action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveActionRowId(activeActionRowId === row.id ? null : row.id);
                      }}
                    >
                      <Icon name="OptionMore" className="table__action-icon" />
                    </button>
                    <ActionDropdown 
                      isVisible={activeActionRowId === row.id}
                      onClose={() => setActiveActionRowId(null)}
                      onViewDetails={() => onActionClick(row)}
                      onBlacklist={() => onStatusChange?.(row, 'Blacklisted')}
                      onActivate={() => onStatusChange?.(row, 'Active')}
                    />
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
  );
};
