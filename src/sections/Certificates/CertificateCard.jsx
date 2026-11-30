import React from 'react';

export function CertificateCard({
  category,
  title,
  countBadge,
  badges = [],
  description,
  imageSrc,
  imageAlt,
  buttonText,
  onOpenModal,
  variant = 'warning'
}) {
  const isCyan = variant === 'info';
  const borderClass = isCyan ? 'border-info' : 'border-warning';
  const glowStyle = isCyan
    ? { boxShadow: '0 0 15px rgba(13, 202, 240, 0.35)' }
    : { boxShadow: '0 0 15px rgba(244, 201, 0, 0.35)' };
  const titleClass = isCyan ? 'text-info' : 'text-warning';
  const btnClass = isCyan ? 'btn btn-info text-dark fw-bold' : 'btn btn-primary fw-bold';

  return (
    <div className={`card h-100 bg-dark border ${borderClass} d-flex flex-column`} style={glowStyle}>
      {/* Certificate Image Preview Header */}
      <div
        className="bg-black p-3 text-center border-bottom border-secondary d-flex align-items-center justify-content-center"
        style={{
          height: '210px',
          width: '100%',
          backgroundColor: '#0a0a0a',
          cursor: 'pointer'
        }}
        onClick={onOpenModal}
      >
        <img
          src={imageSrc}
          alt={imageAlt || title}
          className="img-fluid rounded"
          style={{
            maxHeight: '180px',
            maxWidth: '100%',
            objectFit: 'contain'
          }}
        />
      </div>

      {/* Card Body */}
      <div className="card-body d-flex flex-column p-3 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center gap-1 mb-2 flex-wrap">
          <span className="badge bg-warning text-dark fw-bold">{category}</span>
          {countBadge && (
            <span className="badge bg-black border border-secondary text-light small">
              {countBadge}
            </span>
          )}
        </div>

        <h5 className={`card-title ${titleClass} fw-bold mb-2`}>{title}</h5>

        <p className="card-text text-light small mb-3" style={{ lineHeight: '1.6' }}>
          {description}
        </p>

        {badges.length > 0 && (
          <div className="d-flex flex-wrap gap-1 mb-3">
            {badges.map((b, i) => (
              <span key={i} className="badge bg-black border border-secondary text-warning small">
                {b}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3">
          <button type="button" className={`${btnClass} w-100 btn-sm`} onClick={onOpenModal}>
            <i className="bi bi-images me-1.5"></i>
            {buttonText || 'View Gallery'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CertificateCard;
