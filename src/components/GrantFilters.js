import React from 'react';
import './GrantFilters.css';

function GrantFilters({ keyword, onKeywordChange, onSearch, loading }) {
  return (
    <div className="grant-filters">
      <div className="filter-group">
        <label htmlFor="keyword-search" className="filter-label">
          Search keywords
        </label>
        <div className="search-row">
          <input
            id="keyword-search"
            type="text"
            className="filter-input"
            placeholder="e.g., research, health, education..."
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
          />
          <button
            type="button"
            className="search-btn"
            onClick={onSearch}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default GrantFilters;
