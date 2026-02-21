import React, { useState, useEffect, useCallback } from 'react';
import { fetchPublicGrants } from '../services/grantApi';
import { SAMPLE_PRIVATE_GRANTS } from '../data/privateGrants';
import GrantCard from './GrantCard';
import GrantFilters from './GrantFilters';
import './GrantList.css';

function GrantList() {
  const [publicGrants, setPublicGrants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState('');

  const loadPublicGrants = useCallback(async (searchKeyword = '') => {
    setLoading(true);
    setError(null);
    try {
      const opportunities = await fetchPublicGrants({
        keyword: searchKeyword,
        rows: 25,
        oppStatuses: 'forecasted|posted',
      });
      setPublicGrants(opportunities);
    } catch (err) {
      setError(err.message || 'Failed to load federal grants. Please try again.');
      setPublicGrants([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPublicGrants();
  }, [loadPublicGrants]);

  const handleSearch = () => {
    loadPublicGrants(keyword);
  };

  return (
    <main className="grant-list-main">
      <section id="public" className="grant-section">
        <h2 className="section-title">Federal Grant Opportunities</h2>
        <p className="section-desc">
          Live data from Grants.gov — automatically updated open opportunities.
        </p>
        <GrantFilters
          keyword={keyword}
          onKeywordChange={setKeyword}
          onSearch={handleSearch}
          loading={loading}
        />
        {error && (
          <div className="error-message">
            {error}
            <button type="button" onClick={() => loadPublicGrants(keyword)}>
              Retry
            </button>
          </div>
        )}
        {loading ? (
          <div className="loading-state">Loading federal grants...</div>
        ) : (
          <div className="grant-grid">
            {publicGrants.length === 0 ? (
              <p className="empty-state">No opportunities found. Try a different search.</p>
            ) : (
              publicGrants.map((grant) => (
                <GrantCard key={grant.number || grant.id || grant.oppNumber || Math.random()} grant={grant} source="public" />
              ))
            )}
          </div>
        )}
      </section>

      <section id="private" className="grant-section">
        <h2 className="section-title">Foundation &amp; Private Sector Grants</h2>
        <p className="section-desc">
          Curated opportunities from major foundations. In production, this would integrate with foundation databases.
        </p>
        <div className="grant-grid">
          {SAMPLE_PRIVATE_GRANTS.map((grant) => (
            <GrantCard key={grant.id} grant={grant} source="private" />
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <h2 className="section-title">About This Resource</h2>
        <div className="about-content">
          <p>
            This grant aggregator pulls federal opportunities directly from Grants.gov in real time.
            Foundation and private sector grants are curated from major philanthropic sources.
          </p>
          <p>
            For comprehensive private foundation data, services like Candid (formerly Foundation Center)
            offer APIs with extensive coverage of foundation grants.
          </p>
        </div>
      </section>
    </main>
  );
}

export default GrantList;
