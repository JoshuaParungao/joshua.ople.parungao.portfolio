import React from 'react';

export function ContactInformation() {
  const phoneNumbers = [
    { number: '0961-038-8378', tel: '09610388378', network: 'Smart' },
    { number: '0905-221-7707', tel: '09052217707', network: 'Globe' },
    { number: '0963-309-8692', tel: '09633098692', network: 'Smart / TNT' }
  ];

  return (
    <div className="contact-info text-center mb-4">
      <h2 className="display-6 fw-bold mb-2 text-warning">Get In Touch</h2>
      <p className="text-white-50 mb-3">
        Feel free to reach out directly via call, SMS, email, or social media.
      </p>

      {/* Direct Contact Numbers Pill Bar */}
      <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mb-3">
        {phoneNumbers.map((p, idx) => (
          <a
            key={idx}
            href={`tel:${p.tel}`}
            className="btn btn-outline-warning btn-sm rounded-pill px-3 py-1.5 shadow-sm d-inline-flex align-items-center gap-2 text-decoration-none"
            style={{ background: '#0e1117', fontSize: '0.9rem' }}
            title={`Call ${p.number}`}
          >
            <i className="bi bi-telephone-fill text-warning" />
            <span className="text-light fw-bold">{p.number}</span>
            <span className="badge bg-warning text-dark fw-bold ms-1" style={{ fontSize: '0.68rem' }}>
              {p.network}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default ContactInformation;
