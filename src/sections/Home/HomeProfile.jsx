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
      <h1 className="mb-1" style={{ fontSize: '2.3rem' }}>{author.name}</h1>
      <div className="text-warning fw-bold mb-2" style={{ fontSize: '1.15rem', letterSpacing: '0.5px' }}>
        {author.title}
      </div>
      <p className="text-white-50 small mb-3" style={{ lineHeight: '1.6' }}>
        {author.bio}
      </p>

      {/* Verified Credly Digital Badges & ATS Resume */}
      <div className="mb-3 d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2">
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

        <a
          href="/resume.html"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-warning btn-sm fw-bold d-inline-flex align-items-center gap-2 py-2 px-3 rounded shadow-sm text-decoration-none"
          style={{
            background: 'linear-gradient(145deg, #141414, #080808)',
            border: '1px solid #f4c900',
            color: '#f4c900',
            boxShadow: '0 0 15px rgba(244, 201, 0, 0.25)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            height: '58px'
          }}
          title="Open Joshua Parungao's Updated ATS-Compliant Resume"
        >
          <i className="bi bi-file-earmark-person-fill fs-5 text-warning" />
          <div className="text-start">
            <div className="text-warning fw-bold" style={{ fontSize: '0.8rem', lineHeight: '1.2' }}>
              ATS Resume ↗
            </div>
            <div className="text-white-50" style={{ fontSize: '0.7rem' }}>
              1-Page / ATS
            </div>
          </div>
        </a>

        <a
          href="/cv.html"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-warning btn-sm fw-bold d-inline-flex align-items-center gap-2 py-2 px-3 rounded shadow-sm text-decoration-none"
          style={{
            background: 'linear-gradient(145deg, #141414, #080808)',
            border: '1px solid rgba(244, 201, 0, 0.6)',
            color: '#f4c900',
            boxShadow: '0 0 15px rgba(244, 201, 0, 0.2)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            height: '58px'
          }}
          title="Open Joshua Parungao's Comprehensive Curriculum Vitae (CV)"
        >
          <i className="bi bi-file-earmark-text-fill fs-5 text-warning" />
          <div className="text-start">
            <div className="text-warning fw-bold" style={{ fontSize: '0.8rem', lineHeight: '1.2' }}>
              Full CV ↗
            </div>
            <div className="text-white-50" style={{ fontSize: '0.7rem' }}>
              Academic &amp; Tech
            </div>
          </div>
        </a>
      </div>

      {/* Dual Expertise Skill Badges: Software Engineering + IT Support & Technician */}
      <div className="d-flex flex-wrap gap-1 justify-content-center justify-content-lg-start">
        <span className="badge bg-black border border-warning text-warning">Cloud POS &amp; ERP</span>
        <span className="badge bg-dark border border-secondary text-light">Full-Stack Dev</span>
        <span className="badge bg-black border border-info text-info">IT Support &amp; Helpdesk</span>
        <span className="badge bg-black border border-info text-info">PC &amp; Laptop Hardware Repair</span>
        <span className="badge bg-black border border-info text-info">CCTV Surveillance</span>
        <span className="badge bg-black border border-info text-info">Printer Servicing</span>
        <span className="badge bg-black border border-info text-info">LAN &amp; Networking</span>
        <span className="badge bg-dark border border-secondary text-light">PostgreSQL</span>
      </div>
    </div>
  );
}

export default HomeProfile;
