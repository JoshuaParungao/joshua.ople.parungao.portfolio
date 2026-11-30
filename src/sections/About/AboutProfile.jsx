import React from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';

export function AboutProfile() {
  const { author } = portfolioConfig;

  return (
    <div className="about-profile mb-4">
      <h2 className="mb-3">About Me</h2>
      <p style={{ fontSize: '1.08rem', lineHeight: '1.75', color: '#1a1a1a', fontWeight: '500' }}>
        {author.extendedBio}
      </p>
      <div className="mt-3 d-flex flex-wrap gap-2">
        <a
          href="/resume.html"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-warning btn-sm fw-bold px-3 py-2 rounded shadow-sm d-inline-flex align-items-center gap-2 text-dark"
          title="Open Joshua Parungao's Updated ATS-Compliant Resume"
        >
          <i className="bi bi-file-earmark-person-fill text-dark" />
          <span>View ATS Resume ↗</span>
        </a>
        <a
          href="/cv.html"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-warning btn-sm fw-bold px-3 py-2 rounded shadow-sm d-inline-flex align-items-center gap-2"
          style={{ background: '#111' }}
          title="Open Joshua Parungao's Comprehensive Curriculum Vitae (CV)"
        >
          <i className="bi bi-file-earmark-text-fill text-warning" />
          <span>View Full CV ↗</span>
        </a>
      </div>
    </div>
  );
}

export default AboutProfile;
