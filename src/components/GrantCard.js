import React from 'react';
import './GrantCard.css';

function GrantCard({ grant, source }) {
  const isPublic = source === 'public';
  const title = grant.title || grant.opportunityTitle || grant.oppTitle || 'Untitled Opportunity';
  const agency = grant.agencyName || grant.agency || grant.funder || '';
  const postedDate = grant.openDate || grant.postDate || grant.postedDate || grant.deadline || '';
  const closeDate = grant.closeDate || grant.deadline || '';
  const description = grant.description || grant.synopsis || grant.synopsisDesc || '';
  const oppNum = grant.number || grant.oppNumber || grant.oppNum || grant.id || '';
  const link = grant.link || (isPublic && oppNum ? `https://www.grants.gov/search-results-detail/${oppNum}` : null);

  return (
    <article className="grant-card">
      <div className="grant-card-header">
        <span className={`grant-badge ${isPublic ? 'badge-public' : 'badge-private'}`}>
          {isPublic ? 'Federal' : 'Foundation'}
        </span>
        {postedDate && (
          <span className="grant-date">
            Posted: {typeof postedDate === 'string' ? postedDate : new Date(postedDate).toLocaleDateString()}
          </span>
        )}
      </div>
      <h3 className="grant-title">{title}</h3>
      {agency && <p className="grant-agency">{agency}</p>}
      {closeDate && (
        <p className="grant-deadline">
          <strong>Closes:</strong> {typeof closeDate === 'string' ? closeDate : new Date(closeDate).toLocaleDateString()}
        </p>
      )}
      {description && (
        <p className="grant-description">
          {description.length > 200 ? `${description.substring(0, 200)}...` : description}
        </p>
      )}
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="grant-link">
          View full details →
        </a>
      )}
    </article>
  );
}

export default GrantCard;
