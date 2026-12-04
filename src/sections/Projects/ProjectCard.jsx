import React from 'react';

export function ProjectCard({
  badge,
  secondaryBadges = [],
  title,
  description,
  imageSrc,
  imageAlt,
  tags = [],
  client,
  actionBtnText,
  onActionClick,
  externalLink,
  externalLinkText,
  liveDemoLink,
  liveDemoText,
  extraLink,
  extraLinkText,
  secondaryActionBtnText,
  variant = 'warning',
  isFeatured = false
}) {
  const isCyan = variant === 'info';
  const borderClass = isCyan ? 'border-info' : 'border-warning';
  const glowStyle = isCyan
    ? { boxShadow: '0 0 15px rgba(13, 202, 240, 0.35)' }
    : { boxShadow: '0 0 15px rgba(244, 201, 0, 0.35)' };
  const titleClass = isCyan ? 'text-info' : 'text-warning';
  const btnClass = isCyan ? 'btn btn-info text-dark fw-bold' : 'btn btn-primary fw-bold';

  const cardBodyContent = (
    <div className="card-body d-flex flex-column p-3 p-lg-4 flex-grow-1">
      {/* Badges */}
      <div className="d-flex align-items-center gap-1 mb-2 flex-wrap">
        {badge && (
          <span className={`badge ${isCyan ? 'bg-info text-dark' : 'bg-warning text-dark'} fw-bold`}>
            {badge}
          </span>
        )}
        {secondaryBadges.map((b, i) => (
          <span key={i} className={`badge ${b.class || 'bg-secondary'}`}>
            {b.text}
          </span>
        ))}
      </div>

      {/* Title */}
      <h5 className={`card-title ${titleClass} fw-bold mb-2`}>{title}</h5>

      {/* Description */}
      <p className="card-text text-light small mb-3" style={{ lineHeight: '1.6' }}>
        {description}
      </p>

      {/* Verified Client / Owner Legitimacy Badge */}
      {client && (
        <div
          className="p-2.5 mb-3 rounded border text-start d-flex align-items-center gap-2"
          style={{
            background: 'linear-gradient(145deg, #161b24, #0b0e14)',
            borderColor: isCyan ? 'rgba(13, 202, 240, 0.4)' : 'rgba(244, 201, 0, 0.4)',
            fontSize: '0.82rem',
            boxShadow: isCyan ? '0 0 10px rgba(13, 202, 240, 0.15)' : '0 0 10px rgba(244, 201, 0, 0.15)'
          }}
        >
          <i className={`bi bi-patch-check-fill fs-5 flex-shrink-0 ${isCyan ? 'text-info' : 'text-warning'}`} />
          <div className="flex-grow-1 lh-sm">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-1 mb-1">
              <span className="text-light fw-bold" style={{ fontSize: '0.85rem' }}>{client.name}</span>
              <span className={`badge ${isCyan ? 'bg-info text-dark' : 'bg-warning text-dark'} fw-bold`} style={{ fontSize: '0.68rem' }}>
                {client.role || 'Verified Owner / Client'}
              </span>
            </div>
            <div className="text-white-50" style={{ fontSize: '0.75rem' }}>
              {client.profession && <span className="text-light-emphasis">{client.profession} &bull; </span>}
              <span>Contact: </span>
              <a
                href={`tel:${client.contact?.replace(/[^0-9]/g, '')}`}
                className={`${isCyan ? 'text-info' : 'text-warning'} text-decoration-none fw-semibold`}
              >
                {client.contact}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tech Stack Tags */}
      {tags && tags.length > 0 && (
        <div className="d-flex flex-wrap gap-1 mb-3">
          {tags.map((tag, idx) => (
            <span key={idx} className="badge bg-black border border-secondary text-warning small">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="d-flex gap-2 flex-wrap align-items-center mt-auto pt-3">
        {actionBtnText && (
          <button type="button" className={`${btnClass} btn-sm`} onClick={onActionClick}>
            {actionBtnText}
          </button>
        )}
        {liveDemoLink && (
          <a
            href={liveDemoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm fw-bold text-white shadow d-inline-flex align-items-center gap-1.5"
            style={{
              backgroundColor: '#1e60ff',
              borderColor: '#1e60ff',
              boxShadow: '0 0 15px rgba(30, 96, 255, 0.5)',
            }}
          >
            <i className="bi bi-play-circle-fill"></i>
            <span>{liveDemoText || 'Live Demo ↗'}</span>
          </a>
        )}
        {externalLink && (
          <a
            href={externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-sm ${isCyan ? 'btn-outline-info' : 'btn-outline-warning'} fw-bold`}
          >
            {externalLinkText || 'View Live ↗'}
          </a>
        )}
        {extraLink && (
          <a
            href={extraLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-success fw-bold d-inline-flex align-items-center gap-1"
          >
            <i className="bi bi-download"></i>
            <span>{extraLinkText || 'Download ↗'}</span>
          </a>
        )}
        {secondaryActionBtnText && (
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary fw-bold"
            disabled
            style={{ cursor: 'not-allowed', opacity: 0.85 }}
          >
            <i className="bi bi-hdd-network-fill me-1 text-info"></i>{secondaryActionBtnText}
          </button>
        )}
      </div>
    </div>
  );

  if (isFeatured) {
    return (
      <div className={`card h-100 bg-dark border ${borderClass} overflow-hidden`} style={glowStyle}>
        <div className="row g-0 align-items-stretch h-100">
          <div
            className="col-12 col-lg-5 bg-black p-3 d-flex align-items-center justify-content-center border-bottom border-lg-bottom-0 border-secondary"
            style={{ minHeight: '240px', backgroundColor: '#0a0a0a' }}
          >
            <img
              src={imageSrc}
              alt={imageAlt || title}
              className="img-fluid rounded"
              style={{
                maxHeight: '260px',
                maxWidth: '100%',
                objectFit: 'contain',
                filter: isCyan ? 'drop-shadow(0 0 15px rgba(13, 202, 240, 0.3))' : 'none'
              }}
            />
          </div>
          <div className="col-12 col-lg-7 d-flex flex-column">
            {cardBodyContent}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`card h-100 bg-dark border ${borderClass} d-flex flex-column`} style={glowStyle}>
      {/* Project Image Header */}
      <div
        className="bg-black p-3 text-center border-bottom border-secondary d-flex align-items-center justify-content-center"
        style={{
          height: '210px',
          width: '100%',
          backgroundColor: '#0a0a0a'
        }}
      >
        <img
          src={imageSrc}
          alt={imageAlt || title}
          className="img-fluid rounded"
          style={{
            maxHeight: '180px',
            maxWidth: '100%',
            objectFit: 'contain',
            filter: isCyan ? 'drop-shadow(0 0 15px rgba(13, 202, 240, 0.3))' : 'none'
          }}
        />
      </div>

      {/* Project Card Body */}
      {cardBodyContent}
    </div>
  );
}

export default ProjectCard;
