import React from 'react';

export function EducationCard({
  institution,
  degree,
  status,
  description,
  logoSrc = 'https://web.ua.edu.ph/wp-content/uploads/2024/09/ua-logo.png',
  fallbackLogo = '/image/ua-logo-official.png',
  honors = []
}) {
  return (
    <div className="card p-3 mb-3 bg-dark border-secondary">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
        <div className="d-flex align-items-center gap-2">
          {logoSrc && (
            <img
              src={logoSrc}
              alt={`${institution} Logo`}
              style={{ height: '34px', width: '34px', objectFit: 'contain' }}
              onError={(e) => {
                if (fallbackLogo) e.currentTarget.src = fallbackLogo;
              }}
            />
          )}
          <h5 className="card-title text-warning fw-bold mb-0">{institution}</h5>
        </div>
        {status && <span className="badge bg-warning text-dark fw-bold">{status}</span>}
      </div>
      {degree && <div className="text-light fw-bold mb-1">{degree}</div>}
      {description && <p className="card-text text-white-50 small mb-2">{description}</p>}
      {honors && honors.length > 0 && (
        <div className="d-flex flex-wrap gap-2 mt-2 pt-1">
          {honors.map((h, i) => (
            <span key={i} className="badge bg-black border border-warning text-warning small py-1 px-2">
              <i className="bi bi-award-fill me-1"></i>
              {h}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default EducationCard;
