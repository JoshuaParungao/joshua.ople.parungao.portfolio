import React, { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';
import { portfolioConfig } from '../../config/portfolioConfig';
import posynctifyLogo from '../../assets/images/projects/posynctify/posynctify-logo.jpg';
import syncinLogo from '../../assets/images/projects/syncin/syncin-logo.png';
import uameshLogo from '../../assets/images/projects/uamesh/ua-logo.png';
import oclearLogo from '../../assets/images/projects/oclear/logo.png';
import './projects.css';

export function ProjectsSection() {
  const [activeModal, setActiveModal] = useState(null);
  const { flagships } = portfolioConfig;

  return (
    <section id="projects" className="projects-section">
      <h2 className="mb-4">Projects</h2>

      <div className="row g-4">
        {/* Featured Capstone: POSynctify — Cloud Point of Sale & Universal Business Management Platform */}
        <div className="col-12">
          <ProjectCard
            isFeatured
            badge="⭐ FEATURED CAPSTONE SYSTEM"
            secondaryBadges={[
              { text: 'ACADEMIC CAPSTONE & PRODUCTION', class: 'bg-primary text-white fw-bold' },
              { text: '● LIVE CLOUD DEMO', class: 'bg-success text-white fw-bold' },
              { text: 'Cloud & Offline-First POS', class: 'bg-secondary' }
            ]}
            title={flagships.posynctify.title}
            description={flagships.posynctify.description}
            imageSrc={posynctifyLogo}
            imageAlt="POSynctify Cloud POS & Universal Business Management Platform"
            tags={flagships.posynctify.stack}
            actionBtnText="Explore Full Specs & Architecture"
            onActionClick={() => setActiveModal('posynctify')}
            liveDemoLink="http://i41hiagpd95rj79rh3habdao.187.77.131.56.sslip.io/?from=portfolio"
            liveDemoText="Live Demo ↗"
            variant="warning"
          />
        </div>

        {/* 1. MedC — Enterprise LAN-Based Drugstore POS, Expiry Tracking & Inventory ERP */}
        <div className="col-12 col-lg-6">
          <ProjectCard
            badge="⭐ FEATURED CLIENT SYSTEM"
            secondaryBadges={[
              { text: 'PROPRIETARY CLIENT SYSTEM', class: 'bg-danger text-white fw-bold' },
              { text: '● ON-PREMISE PRODUCTION', class: 'bg-success text-white fw-bold' },
              { text: '3-App Desktop LAN Suite', class: 'bg-secondary' }
            ]}
            title={flagships.medc.title}
            description={flagships.medc.description}
            client={{
              name: 'Shiem Mas Sison',
              role: 'Owner / Client',
              contact: '0961-541-3646',
              profession: 'Businessman'
            }}
            imageSrc="/src/assets/images/projects/medc/logo.png"
            imageAlt="MedC Drugstore LAN POS Suite"
            tags={flagships.medc.stack}
            actionBtnText="Explore Specs & 3 LAN Apps"
            onActionClick={() => setActiveModal('medc')}
            secondaryActionBtnText="Client LAN Only"
            variant="info"
          />
        </div>

        {/* 2. Arunafeltz — Enterprise Multi-Branch Cloud POS, Inventory & Service ERP */}
        <div className="col-12 col-lg-6">
          <ProjectCard
            badge="⭐ FEATURED CLIENT SYSTEM"
            secondaryBadges={[
              { text: 'PROPRIETARY CLIENT SYSTEM', class: 'bg-danger text-white fw-bold' },
              { text: '● ACTIVE PRODUCTION', class: 'bg-success text-white fw-bold' },
              { text: 'Multi-Branch Cloud POS', class: 'bg-secondary' }
            ]}
            title={flagships.arunafeltz.title}
            description={flagships.arunafeltz.description}
            client={{
              name: 'Mylene Bambie Malit',
              role: 'Owner / Client',
              contact: '0919-080-8975',
              profession: 'Businesswoman'
            }}
            imageSrc="/src/assets/images/projects/arunafeltz/banner.jpg"
            imageAlt="Arunafeltz Cloud POS & ERP"
            tags={flagships.arunafeltz.stack}
            actionBtnText="Explore Specs & Architecture"
            onActionClick={() => setActiveModal('arunafeltz')}
            externalLink="https://arunafeltzcomputerpos.cloud/"
            externalLinkText="Production Portal ↗"
            variant="warning"
          />
        </div>

        {/* 3. Sync In — Cross-Platform Smart Attendance & Cryptographic Session Ecosystem */}
        <div className="col-12 col-lg-6">
          <ProjectCard
            badge="⭐ FEATURED INSTITUTIONAL SYSTEM"
            secondaryBadges={[
              { text: 'ACTIVE PRODUCTION (UA)', class: 'bg-danger text-white fw-bold' },
              { text: '● LIVE WEB APP', class: 'bg-success text-white fw-bold' },
              { text: 'DSA SHA-256 ANTI-TAMPER', class: 'bg-info text-dark fw-bold' },
              { text: 'DYNAMIC INTERVAL QR', class: 'bg-warning text-dark fw-bold' },
              { text: 'MOBILE & DESKTOP LEAD', class: 'bg-primary text-white fw-bold' },
              { text: 'Mobile & LAN Suite', class: 'bg-secondary' }
            ]}
            title={flagships.syncin.title}
            description={flagships.syncin.description}
            imageSrc={syncinLogo}
            imageAlt="Sync In Cross-Platform Attendance & Session Management"
            tags={flagships.syncin.stack}
            actionBtnText="Explore Specs & Architecture"
            onActionClick={() => setActiveModal('syncin')}
            liveDemoLink="https://syncin.ua-cit.com/"
            liveDemoText="Live Web App ↗"
            extraLink="https://drive.google.com/drive/u/0/folders/1lhS19P6QrQW9lFaqE8Ct1OL_rPzquQJ4"
            extraLinkText="EXE & APK ↗"
            variant="warning"
          />
        </div>

        {/* 4. UA Mesh — Campus Network Device Authorization Portal & AI MAC Validator */}
        <div className="col-12 col-lg-6">
          <ProjectCard
            badge="⭐ FEATURED INSTITUTIONAL PRODUCTION"
            secondaryBadges={[
              { text: 'ACTIVE PRODUCTION (UA)', class: 'bg-danger text-white fw-bold' },
              { text: '● LIVE CLOUD', class: 'bg-success text-white fw-bold' },
              { text: 'AI OCR & RFC 7042', class: 'bg-warning text-dark fw-bold' },
              { text: 'Campus Network Security', class: 'bg-secondary' }
            ]}
            title={flagships.uamesh.title}
            description={flagships.uamesh.description}
            imageSrc={uameshLogo}
            imageAlt="UA Mesh Campus Network Device Authorization Portal"
            tags={flagships.uamesh.stack}
            actionBtnText="Explore Specs & Architecture"
            onActionClick={() => setActiveModal('uamesh')}
            liveDemoLink="https://uamesh.vercel.app"
            liveDemoText="Live Portal ↗"
            variant="warning"
          />
        </div>

        {/* 5. O'Clear Dental Clinic — Enterprise Practice Management, POS, Inventory & Patient Portal Ecosystem */}
        <div className="col-12 col-lg-6">
          <ProjectCard
            badge="⭐ FEATURED CLINICAL ERP"
            secondaryBadges={[
              { text: 'ACTIVE DEVELOPMENT', class: 'bg-primary text-white fw-bold' },
              { text: '● LIVE CLOUD DEMO', class: 'bg-success text-white fw-bold' },
              { text: 'Dental ERP & Patient Portal', class: 'bg-secondary' }
            ]}
            title={flagships.oclear.title}
            description={flagships.oclear.description}
            client={{
              name: 'Dr. Claire Ann T. Cordova',
              role: 'Owner / Client',
              contact: '0917-975-8276',
              profession: 'Dentist'
            }}
            imageSrc={oclearLogo}
            imageAlt="O'Clear Dental Clinic Practice Management, POS & Patient Portal"
            tags={flagships.oclear.stack}
            actionBtnText="Explore Specs & Architecture"
            onActionClick={() => setActiveModal('oclear')}
            liveDemoLink="https://uzndnmatibodoim9edym4azt.187.77.131.56.sslip.io/"
            liveDemoText="Live Demo ↗"
            variant="warning"
          />
        </div>

        {/* 6. Comprehensive Profile in Editing, Design, and Photography */}
        <div className="col-12 col-lg-6">
          <ProjectCard
            badge="CREATIVE LEADERSHIP"
            secondaryBadges={[
              { text: 'BRANDING & MULTIMEDIA', class: 'bg-info text-dark fw-bold' },
              { text: 'GRAPHIC DESIGN & PHOTO', class: 'bg-secondary text-white' }
            ]}
            title="Comprehensive Profile in Editing, Design, and Photography"
            description="Professional summary of creative projects, brand identities, digital assets, video editing, and commercial photography."
            imageSrc="/image/shot.jpg"
            imageAlt="Design & Photography Portfolio"
            tags={['Photoshop', 'Illustrator', 'CorelDRAW', 'Premiere Pro', 'Lightroom']}
            actionBtnText="View Creative Showcase"
            onActionClick={() => setActiveModal('design')}
            variant="warning"
          />
        </div>
      </div>

      {/* Architectural Modal Renderer */}
      <ProjectDetails activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </section>
  );
}

export default ProjectsSection;
