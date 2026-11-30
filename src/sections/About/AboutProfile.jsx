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
    </div>
  );
}

export default AboutProfile;
