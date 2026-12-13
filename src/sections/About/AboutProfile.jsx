import React from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';

export function AboutProfile() {
  const { author } = portfolioConfig;

  const freelanceServices = [
    {
      icon: 'bi-window-stack',
      title: 'Custom Web Apps & Portals',
      desc: 'Business portals, booking & scheduling platforms, dashboards, and client-facing web systems built to exact workflow specs.'
    },
    {
      icon: 'bi-shop-window',
      title: 'POS, Inventory & Cloud ERPs',
      desc: 'Multi-branch retail POS, serialized stock control, billing/invoicing, digital payments (PayMongo QR Ph), and financial analytics.'
    },
    {
      icon: 'bi-phone-flip',
      title: 'Mobile & Offline Desktop Apps',
      desc: 'Cross-platform mobile apps (React Native / Expo) and zero-lag offline-first desktop LAN suites (Electron + SQLite / PostgreSQL).'
    },
    {
      icon: 'bi-cpu-fill',
      title: 'AI, APIs & IT Infrastructure',
      desc: 'Vision AI & SMS/Email automation, third-party API integrations, plus hands-on PC/laptop repair, LAN cabling, CCTV, and printer setup.'
    }
  ];

  return (
    <div className="about-profile mb-4">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
        <h2 className="mb-0">About Me</h2>
        <span
          className="badge rounded-pill px-3 py-2 fw-bold"
          style={{ background: '#111', color: '#f4c900', border: '1px solid #f4c900', fontSize: '0.8rem' }}
        >
          <i className="bi bi-briefcase-fill me-1" />
          Open for Freelance &amp; Custom System Projects
        </span>
      </div>
      <p style={{ fontSize: '1.08rem', lineHeight: '1.75', color: '#1a1a1a', fontWeight: '500' }}>
        {author.extendedBio}
      </p>

      {/* Freelance Custom Development Capabilities Grid */}
      <div className="row g-3 mt-3">
        {freelanceServices.map((svc, idx) => (
          <div key={idx} className="col-12 col-md-6">
            <div
              className="p-3 rounded h-100 shadow-sm"
              style={{
                background: '#11141a',
                border: '1px solid rgba(244, 201, 0, 0.35)',
                color: '#f8fafc'
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-1">
                <i className={`bi ${svc.icon} text-warning fs-5`} />
                <h6 className="mb-0 text-warning fw-bold">{svc.title}</h6>
              </div>
              <p className="small text-white-50 mb-0" style={{ lineHeight: '1.5' }}>
                {svc.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AboutProfile;
