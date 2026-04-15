import React from 'react';

import { Icon } from '@/components/Icons';
import './Pagination.scss';

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (count: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
  onItemsPerPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, '...', totalPages - 1, totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, 2, '...', totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage, '...', totalPages);
      }
    }
    return pages;
  };

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination">
      <div className="pagination__left">
        <span className="pagination__text">Showing</span>
        <div className="pagination__select-wrapper">
          <select 
            className="pagination__select" 
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <Icon name="ChevronDown" className="pagination__select-icon" />
        </div>
        <span className="pagination__text">out of {totalItems}</span>
      </div>

      <div className="pagination__right">
        <button 
          className="pagination__arrow" 
          onClick={handlePrev} 
          disabled={currentPage === 1}
        >
          <Icon name="ChevronLeft" />
        </button>

        <div className="pagination__pages">
          {getPageNumbers().map((page, idx) => (
            <button
              key={idx}
              className={`pagination__page ${page === currentPage ? 'pagination__page--active' : ''} ${page === '...' ? 'pagination__page--ellipsis' : ''}`}
              onClick={() => typeof page === 'number' && onPageChange(page)}
              disabled={page === '...'}
            >
              {page}
            </button>
          ))}
        </div>

        <button 
          className="pagination__arrow" 
          onClick={handleNext} 
          disabled={currentPage === totalPages}
        >
          <Icon name="ChevronRight" />
        </button>
      </div>
    </div>
  );
};
