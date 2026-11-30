import React, { useState } from 'react';
import { CertificateCard } from './CertificateCard';
import { CertificateGallery } from './CertificateGallery';
import './certificates.css';

export function CertificatesSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('CERTIFICATIONS');
  const credlyUrl = 'https://www.credly.com/users/joshua-parungao.ople';

  const openCategoryModal = (cat) => {
    setActiveCategory(cat);
    setModalOpen(true);
  };

  return (
    <section id="certificates" className="certificates-section">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="mb-1">Certificates &amp; Credentials</h2>
          <p className="text-secondary small mb-0">
            Categorized technical certifications, academic honors, and certificates of employment.
          </p>
        </div>
        <div className="d-flex gap-2">
          <a
            href={credlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-warning text-dark fw-bold btn-sm d-inline-flex align-items-center gap-1 shadow-sm"
          >
            <i className="bi bi-patch-check-fill"></i>
            <span>View Credly Profile ↗</span>
          </a>
          <button
            type="button"
            className="btn btn-outline-warning btn-sm fw-bold d-inline-flex align-items-center gap-1"
            onClick={() => openCategoryModal('CERTIFICATIONS')}
          >
            <i className="bi bi-collection"></i>
            <span>Browse Full Gallery</span>
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* Category 1: CERTIFICATIONS */}
        <div className="col-12 col-lg-4">
          <CertificateCard
            category="CERTIFICATIONS"
            title="Industry &amp; Technical Certifications"
            countBadge="4 Verified Credentials"
            badges={['Cybersecurity', 'AWS Cloud', 'Databases', 'Cisco CCNA']}
            description="Globally verified industry credentials from Pearson VUE (Certiport & CertNexus), Amazon Web Services (AWS) Academy, and Cisco Networking Academy."
            imageSrc="/image/it-specialist-cybersecurity-cert.png"
            imageAlt="IT Specialist Cybersecurity & AWS Industry Certifications"
            buttonText="View Certifications"
            onOpenModal={() => openCategoryModal('CERTIFICATIONS')}
            variant="warning"
          />
        </div>

        {/* Category 2: ACADEMIC AWARDS */}
        <div className="col-12 col-lg-4">
          <CertificateCard
            category="ACADEMIC AWARDS"
            title="University Honors &amp; Academic Awards"
            countBadge="6 Honors &amp; Recognitions"
            badges={["3x President's Lister", "InnovaIT Leadership", "IT Quiz Bee Awards", "Design Dynamo"]}
            description="Academic distinction across University of the Assumption and SNC, including InnovaIT 2025 Leadership Award, IT Quiz Showdown &amp; Design Dynamo victories."
            imageSrc="/image/award.jpg"
            imageAlt="Academic Awards"
            buttonText="View Academic Awards"
            onOpenModal={() => openCategoryModal('ACADEMIC')}
            variant="warning"
          />
        </div>

        {/* Category 3: COE */}
        <div className="col-12 col-lg-4">
          <CertificateCard
            category="COE"
            title="Certificates of Employment (COE)"
            countBadge="2 Verified Records"
            badges={['Topbright Soap', 'Cabalen Basketball', 'Multimedia & IT']}
            description="Verified employment track record, service certificates, and formal work experience from commercial manufacturing and multimedia organizations."
            imageSrc="/image/sabon.jpg"
            imageAlt="Certificate of Employment"
            buttonText="View COE Documents"
            onOpenModal={() => openCategoryModal('COE')}
            variant="warning"
          />
        </div>
      </div>

      {/* Categorized Multi-Tab Certificate Gallery Modal */}
      <CertificateGallery
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        activeTab={activeCategory}
      />
    </section>
  );
}

export default CertificatesSection;
