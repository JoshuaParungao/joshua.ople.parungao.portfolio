import React from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';

export function AboutProfile() {
  const { author } = portfolioConfig;

  const customSystems = [
    {
      icon: 'bi-people-fill',
      title: 'HRIS & Payroll Systems',
      desc: 'Employee 201 files, biometric/QR timekeeping & attendance, shift scheduling, leave & OT approvals, automated payroll & payslip generation.'
    },
    {
      icon: 'bi-calculator-fill',
      title: 'Accounting & Financial Systems',
      desc: 'Double-entry bookkeeping, general ledger, accounts payable/receivable (AP/AR), automated billing & invoicing, expense tracking, and P&L reports.'
    },
    {
      icon: 'bi-shop-window',
      title: 'POS, Inventory & Cloud ERPs',
      desc: 'Multi-branch retail/wholesale & pharmacy POS, serialized & batch FIFO expiry inventory, warehouse/PO tracking, and PayMongo QR Ph checkout.'
    },
    {
      icon: 'bi-calendar2-check-fill',
      title: 'CRM, Booking & Clinic Portals',
      desc: 'Customer relationship management, appointment & hotel/resort reservations, dental/medical EHR portals, and automated SMS/Email reminders.'
    },
    {
      icon: 'bi-mortarboard-fill',
      title: 'School, LMS & Institutional Systems',
      desc: 'Enrollment & registrar management, student/faculty portals, grading & tuition ledgers, smart cryptographic QR attendance, and network access portals.'
    },
    {
      icon: 'bi-boxes',
      title: 'Custom Web, Mobile, Desktop & AI',
      desc: 'E-commerce stores, logistics/fleet & delivery tracking, property/rental & lending systems, offline-first desktop apps, mobile apps, and AI/API automation.'
    }
  ];

  const systemTags = [
    'HRIS & Payroll',
    'Accounting & Bookkeeping',
    'Billing & Invoicing',
    'Cloud POS & ERP',
    'Inventory & Warehouse (WMS)',
    'CRM & Sales Pipeline',
    'Booking & Reservations',
    'Clinic / Hospital EHR',
    'School Management & LMS',
    'Property & Rental Management',
    'Lending & Microfinance',
    'Logistics & Fleet Tracking',
    'E-Commerce & Ordering',
    'Document & Asset Tracking',
    'Mobile Apps (iOS / Android)',
    'Offline Desktop LAN Suites',
    'AI & Workflow Automation'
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
          Open for Freelance &amp; Any Custom System Development
        </span>
      </div>
      <p style={{ fontSize: '1.08rem', lineHeight: '1.75', color: '#1a1a1a', fontWeight: '500' }}>
        {author.extendedBio}
      </p>

      {/* Systems I Can Build — End-to-End Freelance Development */}
      <div className="mt-4">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
          <h4 className="mb-0 fw-bold" style={{ color: '#111', textShadow: 'none' }}>
            <i className="bi bi-code-square me-2 text-dark" />
            Systems I Can Develop For Your Business (End-to-End)
          </h4>
          <span className="small fw-semibold" style={{ color: '#333' }}>
            Built from scratch &bull; Tailored 100% to your workflow
          </span>
        </div>

        <div className="row g-3">
          {customSystems.map((svc, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <div
                className="p-3 rounded h-100 shadow-sm"
                style={{
                  background: '#11141a',
                  border: '1px solid rgba(244, 201, 0, 0.4)',
                  color: '#f8fafc'
                }}
              >
                <div className="d-flex align-items-center gap-2 mb-2">
                  <i className={`bi ${svc.icon} text-warning fs-5`} />
                  <h6 className="mb-0 text-warning fw-bold">{svc.title}</h6>
                </div>
                <p className="small text-white-50 mb-0" style={{ lineHeight: '1.55' }}>
                  {svc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Spectrum Custom Capabilities Banner */}
        <div
          className="mt-3 p-3 rounded shadow-sm"
          style={{
            background: 'linear-gradient(145deg, #141820, #0a0c10)',
            border: '1px solid #f4c900'
          }}
        >
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-2">
            <div>
              <div className="text-warning fw-bold" style={{ fontSize: '0.95rem' }}>
                <i className="bi bi-stars me-1" />
                Need a Different System? I Can Architect &amp; Build Anything You Envision.
              </div>
              <div className="text-white-50 small">
                From small-business tools to enterprise multi-branch platforms — Web, Mobile, or Offline Desktop LAN.
              </div>
            </div>
            <a
              href="#contact"
              className="btn btn-warning btn-sm fw-bold text-dark px-3 py-2 text-nowrap flex-shrink-0"
            >
              Discuss Your System →
            </a>
          </div>
          <div className="d-flex flex-wrap gap-1 pt-2 border-top border-secondary">
            {systemTags.map((tag, i) => (
              <span
                key={i}
                className="badge bg-black border border-secondary text-light"
                style={{ fontSize: '0.73rem', fontWeight: '500' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutProfile;
