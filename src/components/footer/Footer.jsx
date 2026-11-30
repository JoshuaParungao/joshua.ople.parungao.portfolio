import React from 'react';
import './footer.css';

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="container text-center">
        <p className="mb-1 text-light">
          &copy; 2025 <span className="text-warning fw-bold">Joshua Parungao</span>. All rights reserved.
        </p>
        <p className="mb-0 text-secondary small">
          Engineered with React 18, Vite &amp; Enterprise Architecture Standards.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
