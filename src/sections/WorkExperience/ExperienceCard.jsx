import React from 'react';

export function ExperienceCard({ title, duration, company, description, bullets = [], tags = [], isFeatured = false }) {
  return (
    <div className={`card mb-3 p-3 h-100 bg-dark ${isFeatured ? 'border-warning shadow-sm' : 'border-secondary'}`}>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
        <div>
          <h5 className="card-title text-warning fw-bold mb-0">{title}</h5>
          {company && <span className="text-light fw-semibold small">{company}</span>}
        </div>
        {duration && (
          <span className={`badge ${isFeatured ? 'bg-warning text-dark' : 'bg-warning text-dark'} fw-bold`}>
            {duration}
          </span>
        )}
      </div>
      {description && <p className="card-text text-white-50 small mb-2">{description}</p>}
      {bullets && bullets.length > 0 && (
        <ul className="text-light small ps-3 mb-2" style={{ lineHeight: '1.6' }}>
          {bullets.map((b, i) => (
            <li key={i} className="text-white-50 mb-1">
              <span className="text-light">{b}</span>
            </li>
          ))}
        </ul>
      )}
      {tags.length > 0 && (
        <div className="d-flex flex-wrap gap-1 mt-auto pt-2">
          {tags.map((t, i) => (
            <span key={i} className="badge bg-black border border-secondary text-warning small">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExperienceCard;
