import React, { useState, useEffect } from 'react';

const credlyProfileUrl = 'https://www.credly.com/users/joshua-parungao.ople';

export const certificateCategories = {
  CERTIFICATIONS: {
    id: 'CERTIFICATIONS',
    label: 'Certifications',
    count: '4 Verified Credentials',
    items: [
      {
        title: 'CCNA: Introduction to Networks',
        issuer: 'Cisco Networking Academy • University of the Assumption',
        instructor: 'Mar Stephen Sembrano, Instructor',
        src: '/image/ccna-certificate.png',
        pdf: '/image/ccna-certificate.pdf',
        credly: credlyProfileUrl,
        issued: 'Completion Date: 30 May 2025',
        description: 'Awarded to Joshua O. Parungao for successfully completing CCNA: Introduction to Networks offered by University of the Assumption through the Cisco Networking Academy program. Validates foundational proficiencies in enterprise network architectures, IPv4/IPv6 addressing & subnetting, Ethernet switching, and router configuration.'
      },
      {
        title: 'IT Specialist - Cybersecurity',
        issuer: 'Certiport (A Pearson VUE Business) & CertNexus',
        src: '/image/it-specialist-cybersecurity-cert.png',
        pdf: '/image/it-specialist-cybersecurity.pdf',
        credly: credlyProfileUrl,
        code: 'PzVV-uS3J',
        validity: 'Valid through Jul 22, 2031 (Awarded July 22, 2026)',
        description: 'Global Pearson VUE & CertNexus certification validating core competencies in cybersecurity principles, threat mitigation, network defense, access control, and incident response.'
      },
      {
        title: 'AWS Academy Graduate - Cloud Foundations',
        issuer: 'Amazon Web Services (AWS) Academy',
        src: '/image/aws-academy-cloud-foundations.png',
        pdf: '/image/aws-academy-cloud-foundations.pdf',
        credly: 'https://www.credly.com/go/YyHbRb7b',
        issued: 'Issued on May 11, 2026 (20 Hours Completed)',
        description: 'Comprehensive AWS Academy training and digital credential validating foundational knowledge of cloud concepts, AWS core services, security, architecture, pricing, and support.'
      },
      {
        title: 'IT Specialist - Databases',
        issuer: 'Certiport (Pearson VUE)',
        src: '/image/DATABASES-CERTIFICATE_page-0001.jpg',
        issued: 'Issued May 25, 2025',
        credly: credlyProfileUrl,
        description: 'Certified industry proficiency in relational database architecture, relational database modeling, DDL/DML SQL query construction, table relationships, and database security.'
      }
    ]
  },
  ACADEMIC: {
    id: 'ACADEMIC',
    label: 'Academic Awards',
    count: '6 Honors & Recognitions',
    items: [
      {
        title: "President's Lister Awards Ceremony",
        issuer: 'University of the Assumption & SNC',
        src: '/image/award.jpg',
        description: "Official convocation recognition for 3x President's Lister (PL) and 1x Dean's Lister (DL) across academic semesters."
      },
      {
        title: 'Presidential Lister Certificate',
        issuer: 'Office of the University President',
        src: '/image/Presidential Lister.jpg',
        description: 'Certified institutional honor for outstanding academic GPA performance at the University of the Assumption.'
      },
      {
        title: 'Exemplary Leadership Award — Team Leader of Green Python',
        issuer: 'SSITE & College of Information Technology • University of the Assumption',
        src: '/image/leadership-award.png',
        pdf: '/image/leadership-award.pdf',
        issued: 'Awarded November 20, 2025 (InnovaIT 2025)',
        description: 'Certificate of Appreciation awarded to Joshua Parungao in recognition of exemplary leadership, initiative, and dedication as Team Leader of Green Python during InnovaIT 2025 at the University of the Assumption Auditorium.'
      },
      {
        title: 'Third Place — Mind Circuit: The IT Quiz Showdown',
        issuer: 'SSITE & College of Information Technology • University of the Assumption',
        src: '/image/third-place-quiz-bee.png',
        pdf: '/image/third-place-quiz-bee.pdf',
        issued: 'Awarded November 20, 2025 (InnovaIT 2025)',
        description: 'Certificate of Recognition awarded to Joshua Parungao for achieving Third Place in the Mind Circuit – The IT Quiz Showdown during InnovaIT 2025 with the theme "Transforming Visions into Innovations".'
      },
      {
        title: 'Third Place — Design Dynamo: Jersey Creation Contest',
        issuer: 'SSITE & College of Information Technology • University of the Assumption',
        src: '/image/third-place-design-jersey.png',
        pdf: '/image/third-place-design-jersey.pdf',
        issued: 'Awarded November 20, 2025 (InnovaIT 2025)',
        description: 'Certificate of Recognition awarded to Joshua Parungao for achieving Third Place in the Design Dynamo – Jersey Creation Contest during InnovaIT 2025, demonstrating creative design mastery.'
      },
      {
        title: 'IT Quiz Bee Championship Award',
        issuer: 'University IT Days Competition',
        src: '/image/quiz bee.jpg',
        description: 'First Place Champion in the university-wide IT Quiz Bee covering programming, hardware diagnostics, and network systems.'
      }
    ]
  },
  COE: {
    id: 'COE',
    label: 'Certificates of Employment (COE)',
    count: '2 Verified Records',
    items: [
      {
        title: 'Certificate of Employment — Topbright Soap Manufacturing OPC',
        issuer: 'Topbright Soap Manufacturing OPC',
        src: '/image/sabon.jpg',
        duration: 'February 2023 – February 2024',
        role: 'Graphic Artist & IT Support Specialist',
        description: 'Verified tenure overseeing commercial product packaging designs, advertising collaterals, printer repairs, and CCTV maintenance.'
      },
      {
        title: 'Certificate of Service / Recognition — Cabalen Basketball Association',
        issuer: 'Cabalen Basketball Association',
        src: '/image/cba.jpg',
        duration: '2022 – February 2023',
        role: 'Photographer / Graphic Artist / Editor',
        description: 'Official service certificate for commercial tournament coverage, action photography, and livestream broadcasting.'
      }
    ]
  }
};

export function CertificateGallery({ isOpen, onClose, activeTab = 'CERTIFICATIONS' }) {
  const [currentCategory, setCurrentCategory] = useState(activeTab);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeTab && certificateCategories[activeTab]) {
      setCurrentCategory(activeTab);
      setCurrentIndex(0);
    }
  }, [activeTab, isOpen]);

  if (!isOpen) return null;

  const currentCategoryData = certificateCategories[currentCategory] || certificateCategories.CERTIFICATIONS;
  const items = currentCategoryData.items;
  const currentItem = items[currentIndex] || items[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const selectCategory = (catId) => {
    setCurrentCategory(catId);
    setCurrentIndex(0);
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1055 }}>
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content bg-black text-light border border-warning shadow-lg" style={{ borderRadius: '12px' }}>
          
          {/* Modal Header */}
          <div className="modal-header border-secondary pb-3 d-flex justify-content-between align-items-center">
            <div>
              <h5 className="modal-title text-warning fw-bold mb-1">
                <i className="bi bi-award-fill me-2"></i>
                Certificates &amp; Credentials Gallery
              </h5>
              <span className="text-secondary small">
                Viewing: <strong className="text-light">{currentCategoryData.label}</strong> ({currentIndex + 1} of {items.length})
              </span>
            </div>
            <button type="button" className="btn-close btn-close-white" onClick={onClose} aria-label="Close" />
          </div>

          {/* Category Tabs */}
          <div className="px-3 pt-3 bg-dark border-bottom border-secondary d-flex gap-2 flex-wrap">
            {Object.values(certificateCategories).map((cat) => {
              const isActive = cat.id === currentCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`btn btn-sm fw-bold px-3 py-2 rounded-top ${
                    isActive ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'
                  }`}
                  onClick={() => selectCategory(cat.id)}
                >
                  {cat.label} ({cat.items.length})
                </button>
              );
            })}
          </div>

          {/* Modal Body */}
          <div className="modal-body p-4">
            <div className="row g-4 align-items-center">
              
              {/* Image Preview with Arrows */}
              <div className="col-lg-7 text-center position-relative">
                <div
                  className="bg-dark p-2 rounded border border-secondary d-flex align-items-center justify-content-center position-relative"
                  style={{ minHeight: '380px', maxHeight: '480px', overflow: 'hidden' }}
                >
                  <img
                    src={currentItem.src}
                    alt={currentItem.title}
                    className="img-fluid rounded"
                    style={{
                      maxHeight: '450px',
                      maxWidth: '100%',
                      objectFit: 'contain'
                    }}
                  />
                  
                  {/* Prev Button */}
                  {items.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-dark position-absolute top-50 start-0 translate-middle-y ms-2 border border-secondary text-warning"
                      style={{ opacity: 0.9 }}
                      onClick={handlePrev}
                      aria-label="Previous"
                    >
                      <i className="bi bi-chevron-left fs-5"></i>
                    </button>
                  )}

                  {/* Next Button */}
                  {items.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-dark position-absolute top-50 end-0 translate-middle-y me-2 border border-secondary text-warning"
                      style={{ opacity: 0.9 }}
                      onClick={handleNext}
                      aria-label="Next"
                    >
                      <i className="bi bi-chevron-right fs-5"></i>
                    </button>
                  )}
                </div>

                {/* Thumbnails row */}
                {items.length > 1 && (
                  <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
                    {items.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`btn p-1 border ${
                          idx === currentIndex ? 'border-warning shadow' : 'border-secondary opacity-50'
                        }`}
                        style={{ width: '55px', height: '40px', backgroundColor: '#111' }}
                        onClick={() => setCurrentIndex(idx)}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Item Details */}
              <div className="col-lg-5">
                <div className="p-3 bg-dark rounded border border-secondary">
                  <span className="badge bg-warning text-dark fw-bold mb-2">
                    {currentCategoryData.label.toUpperCase()}
                  </span>
                  
                  <h4 className="text-warning fw-bold mb-2">{currentItem.title}</h4>
                  
                  {currentItem.issuer && (
                    <p className="text-light fw-semibold small mb-2">
                      <i className="bi bi-building me-1.5 text-info"></i>
                      {currentItem.issuer}
                    </p>
                  )}

                  {currentItem.instructor && (
                    <p className="text-secondary small mb-1">
                      <i className="bi bi-person-badge me-1.5 text-warning"></i>
                      {currentItem.instructor}
                    </p>
                  )}

                  {currentItem.issued && (
                    <p className="text-warning small mb-1">
                      <i className="bi bi-calendar-check me-1"></i>
                      {currentItem.issued}
                    </p>
                  )}

                  {currentItem.role && (
                    <p className="text-info small mb-1">
                      <strong>Role:</strong> {currentItem.role}
                    </p>
                  )}

                  {currentItem.duration && (
                    <p className="text-secondary small mb-2">
                      <strong>Duration:</strong> {currentItem.duration}
                    </p>
                  )}

                  {currentItem.validity && (
                    <p className="text-success small mb-1">
                      <i className="bi bi-check-circle-fill me-1"></i>
                      {currentItem.validity}
                    </p>
                  )}

                  {currentItem.code && (
                    <p className="text-secondary small mb-2">
                      <strong>Verification Code:</strong> <code>{currentItem.code}</code>
                    </p>
                  )}

                  {currentItem.description && (
                    <p className="text-light small mt-2" style={{ lineHeight: '1.6' }}>
                      {currentItem.description}
                    </p>
                  )}

                  {/* Actions for this item */}
                  <div className="d-flex flex-wrap gap-2 mt-3 pt-2 border-top border-secondary">
                    {currentItem.pdf && (
                      <a
                        href={currentItem.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-warning fw-bold d-inline-flex align-items-center gap-1"
                      >
                        <i className="bi bi-file-earmark-pdf-fill"></i>
                        <span>Open Official PDF ↗</span>
                      </a>
                    )}
                    {currentItem.credly && (
                      <a
                        href={currentItem.credly}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-info fw-bold d-inline-flex align-items-center gap-1"
                      >
                        <i className="bi bi-patch-check-fill"></i>
                        <span>Verify on Credly ↗</span>
                      </a>
                    )}
                    <a
                      href={currentItem.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-light fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      <i className="bi bi-box-arrow-up-right"></i>
                      <span>Full Image ↗</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer border-secondary d-flex justify-content-between align-items-center">
            <span className="text-secondary small">
              Use arrow buttons to browse {currentCategoryData.label}.
            </span>
            <button type="button" className="btn btn-secondary fw-semibold" onClick={onClose}>
              Close Gallery
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CertificateGallery;
