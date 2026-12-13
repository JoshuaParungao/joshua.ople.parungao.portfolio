import React from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';

export function HomeProfile() {
  const { author } = portfolioConfig;
  const credlyUrl = 'https://www.credly.com/users/joshua-parungao.ople';

  return (
    <div className="col-lg-5 text-center text-lg-start">
      <div className="mb-3">
        <img
          src="/src/assets/images/profile/profile.jpg"
          alt={`${author.name} Portrait`}
          className="hero-avatar"
          onError={(e) => {
            e.currentTarget.src = './image/profile.jpg';
          }}
        />
      </div>
      <div className="mb-2 d-flex justify-content-center justify-content-lg-start">
        <span
          className="badge rounded-pill d-inline-flex align-items-center gap-2 px-3 py-2 fw-bold"
          style={{
            background: 'rgba(25, 135, 84, 0.16)',
            border: '1px solid #22c55e',
            color: '#4ade80',
            fontSize: '0.76rem',
            letterSpacing: '0.5px',
            boxShadow: '0 0 12px rgba(34, 197, 94, 0.25)'
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#22c55e',
              display: 'inline-block',
              boxShadow: '0 0 8px #22c55e'
            }}
          />
          AVAILABLE FOR FREELANCE &bull; CUSTOM SYSTEM DEVELOPMENT
        </span>
      </div>
      <h1 className="mb-1" style={{ fontSize: '2.3rem' }}>{author.name}</h1>
      <div className="text-warning fw-bold mb-2" style={{ fontSize: '1.15rem', letterSpacing: '0.5px' }}>
        {author.title}
      </div>
      <p className="text-white-50 small mb-3" style={{ lineHeight: '1.6' }}>
        {author.bio}
      </p>

      {/* Direct Freelance Call-to-Action */}
      <div className="mb-3 d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
        <a
          href="#contact"
          className="btn btn-warning btn-sm fw-bold text-dark px-3 py-2 rounded shadow-sm d-inline-flex align-items-center gap-2"
        >
          <i className="bi bi-code-slash" />
          <span>Hire Me / Build Your System</span>
        </a>
        <a
          href="#projects"
          className="btn btn-outline-warning btn-sm fw-bold px-3 py-2 rounded d-inline-flex align-items-center gap-2"
        >
          <i className="bi bi-layers-fill" />
          <span>View Built Systems ↓</span>
        </a>
      </div>

      {/* Verified Credly Digital Badges */}
      <div className="mb-3 d-flex justify-content-center justify-content-lg-start">
        <a
          href={credlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="d-inline-flex align-items-center gap-2 p-2 rounded bg-black border border-warning text-decoration-none shadow-sm"
          style={{
            background: 'linear-gradient(145deg, #141414, #080808)',
            boxShadow: '0 0 15px rgba(244, 201, 0, 0.25)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          title="View Joshua Parungao on Credly"
        >
          <div className="d-flex align-items-center gap-2">
            <img
              src="/image/it-specialist-databases.png"
              alt="IT Specialist - Databases"
              style={{ width: '42px', height: '42px', objectFit: 'contain' }}
              title="IT Specialist - Databases (Pearson VUE)"
            />
            <img
              src="/image/it-specialist-cybersecurity.png"
              alt="IT Specialist - Cybersecurity"
              style={{ width: '42px', height: '42px', objectFit: 'contain' }}
              title="IT Specialist - Cybersecurity (Certiport & CertNexus)"
            />
            <img
              src="/image/ccna-introduction-to-networks.png"
              alt="CCNA: Introduction to Networks"
              style={{ width: '42px', height: '42px', objectFit: 'contain' }}
              title="CCNA: Introduction to Networks (Cisco)"
            />
            <img
              src="/image/aws-academy-graduate-cloud-foundations-training.png"
              alt="AWS Academy Graduate - Cloud Foundations"
              style={{ width: '42px', height: '42px', objectFit: 'contain' }}
              title="AWS Academy Graduate - Cloud Foundations (AWS)"
            />
          </div>
          <div className="ps-2 border-start border-secondary text-start">
            <div className="text-warning fw-bold d-flex align-items-center gap-1" style={{ fontSize: '0.78rem', lineHeight: '1.2' }}>
              <i className="bi bi-patch-check-fill text-info"></i>
              <span>Credly Verified ↗</span>
            </div>
            <div className="text-secondary" style={{ fontSize: '0.7rem' }}>
              4 Digital Badges
            </div>
          </div>
        </a>
      </div>

      {/* Dual Expertise Skill Badges: Custom Software Engineering + IT Support & Technician */}
      <div className="d-flex flex-wrap gap-1 justify-content-center justify-content-lg-start">
        <span className="badge bg-black border border-warning text-warning">Any Custom System</span>
        <span className="badge bg-black border border-warning text-warning">Web &bull; Mobile &bull; Desktop</span>
        <span className="badge bg-black border border-warning text-warning">Cloud POS &amp; ERP</span>
        <span className="badge bg-dark border border-secondary text-light">Full-Stack Freelancer</span>
        <span className="badge bg-dark border border-secondary text-light">API &amp; AI Automation</span>
        <span className="badge bg-black border border-info text-info">IT Support &amp; Networking</span>
        <span className="badge bg-black border border-info text-info">PC / CCTV / Printers</span>
        <span className="badge bg-dark border border-secondary text-light">PostgreSQL</span>
      </div>
    </div>
  );
}

export default HomeProfile;
