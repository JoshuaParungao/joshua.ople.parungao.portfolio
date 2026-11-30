import React, { useState } from 'react';
import { ProjectGallery } from './ProjectGallery';
import posynctifyLogo from '../../assets/images/projects/posynctify/posynctify-logo.jpg';
import posynctifyIcon from '../../assets/images/projects/posynctify/posynctify-icon.jpg';
import syncinLogo from '../../assets/images/projects/syncin/syncin-logo.png';
import syncinIcon from '../../assets/images/projects/syncin/syncin-icon.png';
import syncinDashboard from '../../assets/images/projects/syncin/syncin-dashboard.png';
import uameshLogo from '../../assets/images/projects/uamesh/ua-logo.png';
import uameshFacade from '../../assets/images/projects/uamesh/uafacade.jpg';
import oclearLanding from '../../assets/images/projects/oclear/landing-page.png';

export function ProjectDetails({ activeModal, onClose }) {
  if (!activeModal) return null;

  const posynctifyImages = [
    { src: posynctifyLogo, alt: 'POSynctify Platform Logo', caption: 'POSynctify Universal Cloud Point of Sale & Management Platform' },
    { src: posynctifyIcon, alt: 'POSynctify Sync Engine & Alerts', caption: 'Offline-First Synchronized Architecture & Real-Time Business Telemetry' }
  ];

  const arunafeltzImages = [
    { src: '/src/assets/images/projects/arunafeltz/banner.jpg', alt: 'Arunafeltz Banner', caption: 'Cloud POS Cashiering & Store Operations Dashboard' },
    { src: '/src/assets/images/projects/arunafeltz/logo.png', alt: 'Arunafeltz Logo', caption: 'Arunafeltz Cloud Computer POS & Business Monitoring ERP' },
    { src: '/src/assets/images/projects/arunafeltz/receipt.png', alt: 'Arunafeltz Receipt', caption: 'Automated Receipts, Warranty Slips & Statement Exports' }
  ];

  const medcImages = [
    { src: '/src/assets/images/projects/medc/banner.png', alt: 'MedC Suite Banner', caption: 'MedC Enterprise 3-App LAN Suite Dashboard' },
    { src: '/src/assets/images/projects/medc/logo.png', alt: 'MedC Logo', caption: 'On-Premise Drugstore POS, Expiry & Stock Controller' }
  ];

  const syncinImages = [
    { src: syncinLogo, alt: 'Sync In Platform Logo', caption: 'Sync In — Cross-Platform Smart Attendance Management Ecosystem' },
    { src: syncinDashboard, alt: 'Sync In Desktop Admin Interface', caption: 'Electron Desktop & LAN Session Monitoring Interface' },
    { src: syncinIcon, alt: 'Sync In Mobile Application Icon', caption: 'React Native & Expo Mobile Client with Real-Time QR Scanner' }
  ];

  const uameshImages = [
    { src: uameshLogo, alt: 'UA Mesh Portal Logo', caption: 'UA Mesh — Campus Network Device Authorization & Captive Portal Management' },
    { src: uameshFacade, alt: 'University of the Assumption Campus', caption: 'University of the Assumption — Office of the Management Information Systems & Services (OMISS)' }
  ];

  const oclearImages = [
    { src: oclearLanding, alt: "O'Clear Dental Clinic Web Portal & Booking Interface", caption: "O'Clear Dental Clinic — Web Portal & Online Appointment Scheduling" }
  ];

  const designImages = [
    { src: '/image/LOGO/jm.png', alt: 'JM Logo Design', caption: 'JM Brand Identity & Vector Emblem', category: 'Logos' },
    { src: '/image/LOGO/solar crest logo.png', alt: 'Solar Crest Logo', caption: 'Solar Crest Corporate Branding', category: 'Logos' },
    { src: '/image/LOGO/jm perfume logo.jpg', alt: 'JM Perfume Logo', caption: 'JM Perfume Luxury Product Identity', category: 'Logos' },
    { src: '/image/LOGO/RB8.png', alt: 'RB8 Esports Logo', caption: 'RB8 Esports & Gaming Team Insignia', category: 'Logos' },
    { src: '/image/basketball/prenup.jpg', alt: 'Prenup Photography 1', caption: 'Creative Photography & Color Grading', category: 'Photography' },
    { src: '/image/basketball/prenup2.jpg', alt: 'Prenup Photography 2', caption: 'Professional Portrait & Lighting Artistry', category: 'Photography' },
    { src: '/image/shot.jpg', alt: 'Ocean Silhouette Shot', caption: 'Cinematic Landscape & Travel Photography', category: 'Photography' },
    { src: '/image/basketball/bossj.jpg', alt: 'Sports Action Photography', caption: 'High-Speed Action & Sports Coverage', category: 'Photography' },
    { src: '/image/basketball/aldana.jpg', alt: 'Player Profile & Motion Shot', caption: 'Athletic Event & Candid Motion Grading', category: 'Photography' },
    { src: '/image/PRESENTATION BC.jpg', alt: 'Business Card Presentation', caption: 'Corporate Business Card Mockup & Stationery', category: 'Print & Branding' },
    { src: '/image/PRESENTATION SOLAR CREST BC.jpg', alt: 'Solar Crest Stationery', caption: 'Solar Crest Executive Identity Kit', category: 'Print & Branding' },
    { src: '/image/PRESENTATION copy.jpg', alt: 'Brand Presentation Deck', caption: 'Marketing Layout & Print Collateral', category: 'Print & Branding' },
    { src: '/image/SABON/SABON SIGNAGE.jpg', alt: 'Sabon Store Signage', caption: 'Commercial Storefront Signage & Outdoor Advertising', category: 'Packaging & FMCG' },
    { src: '/image/SABON/SABON JR.jpg', alt: 'Sabon Jr Product Line', caption: 'Retail Product Line Packaging & Character Branding', category: 'Packaging & FMCG' },
    { src: '/image/SABON/REFILL REVOLUTION.jpg', alt: 'Refill Revolution Campaign', caption: 'Eco-Friendly Campaign Poster & Promotion', category: 'Print & Branding' },
    { src: '/image/SABON/PRICELIST.jpg', alt: 'Retail Product Price Board', caption: 'Commercial Price Board & Hierarchy Layout', category: 'Print & Branding' },
    { src: '/image/SABON/PARTNER.jpg', alt: 'Franchise & Dealership Poster', caption: 'B2B Franchise & Dealership Marketing Poster', category: 'Print & Branding' },
    { src: '/image/SABON/OPENING.jpg', alt: 'Grand Opening Announcement', caption: 'Grand Opening Event Promotional Art', category: 'Print & Branding' },
    { src: '/image/SABON/DIY KIT POSTER copy.jpg', alt: 'DIY Soap Kit Poster Guide', caption: 'Consumer Product Education & Step-by-Step Guide', category: 'Print & Branding' },
    { src: '/image/poster son et sa.jpg', alt: 'Son et Lumière Event Poster', caption: 'Concert & Theatrical Event Poster Production', category: 'Print & Branding' },
    { src: '/image/SABON/DW.jpg', alt: 'Dishwashing Liquid Label', caption: 'Consumer FMCG Bottle Label & Regulatory Typography', category: 'Packaging & FMCG' },
    { src: '/image/SABON/LB.jpg', alt: 'Liquid Bleach Label', caption: 'Commercial Chemical Packaging & Hazard Symbol Layout', category: 'Packaging & FMCG' },
    { src: '/image/SABON/HANDSOAP.jpg', alt: 'Antibacterial Hand Soap Packaging', caption: 'Sanitary Product Packaging & Minimalist Aesthetic', category: 'Packaging & FMCG' },
    { src: '/image/SABON/LD copy.jpg', alt: 'Liquid Detergent Label Design', caption: 'Heavy-Duty Liquid Detergent Branding & Packaging', category: 'Packaging & FMCG' },
    { src: '/image/SABON/FABCON BLACK copy.jpg', alt: 'Fabric Conditioner Mystique Label', caption: 'Premium Line Fabric Softener Bottle Decal', category: 'Packaging & FMCG' },
    { src: '/image/SABON/FABCON.jpg', alt: 'Fabric Conditioner Standard Label', caption: 'Volume Packaging & Print-Ready Production File', category: 'Packaging & FMCG' },
    { src: '/image/SABON/BARETA.jpg', alt: 'Bar Detergent Wrap', caption: 'FMCG Soap Bar Packaging Box & Foil Wrapper', category: 'Packaging & FMCG' },
    { src: '/image/BAR.jpg', alt: 'Bar Soap Packaging Mockup', caption: '3D Mockup Visualization & Package Prototyping', category: 'Packaging & FMCG' },
    { src: "/image/'91.png", alt: "'91 Apparel & Graphic Art", caption: 'Streetwear Apparel Typography & Merch Illustration', category: 'Print & Branding' },
    { src: '/image/cover copy.jpg', alt: 'Editorial & Portfolio Cover Art', caption: 'Editorial Cover Art, Magazine Typography & Layout', category: 'Print & Branding' }
  ];

  const [designIndex, setDesignIndex] = useState(0);
  const [designCategory, setDesignCategory] = useState('All');

  const filteredDesignImages = designCategory === 'All'
    ? designImages
    : designImages.filter((item) => item.category === designCategory);

  const safeDesignIndex = Math.min(designIndex, Math.max(0, filteredDesignImages.length - 1));
  const currentDesignItem = filteredDesignImages[safeDesignIndex];

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1055 }}>
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content bg-black text-light border border-warning shadow-lg">
          <div className="modal-header border-bottom border-secondary d-flex justify-content-between align-items-center">
            <div>
              <span className="badge bg-warning text-dark fw-bold mb-1">
                {activeModal === 'design' ? 'CREATIVE DIRECTION & MULTIMEDIA DESIGN' : 'ENTERPRISE SYSTEM ARCHITECTURE'}
              </span>
              <h4 className="modal-title text-warning fw-bold mb-0">
                {activeModal === 'posynctify' && 'POSynctify — Cloud Point of Sale & Universal Business Management Platform'}
                {activeModal === 'arunafeltz' && 'Arunafeltz — Enterprise Multi-Branch Cloud POS, Serial Lifecycle & Computer Store ERP'}
                {activeModal === 'medc' && 'MedC — Enterprise LAN-Based Drugstore POS, Expiry Tracking & Inventory ERP'}
                {activeModal === 'syncin' && 'Sync In — Cross-Platform Smart Attendance & Session Management Ecosystem'}
                {activeModal === 'uamesh' && 'UA Mesh — Campus Network Device Authorization Portal & AI MAC Validator'}
                {activeModal === 'oclear' && "O'Clear Dental Clinic — Enterprise Practice Management, POS, EHR & Patient Portal"}
                {activeModal === 'design' && 'Comprehensive Profile in Editing, Design, and Photography'}
              </h4>
            </div>
            <button type="button" className="btn-close btn-close-white" onClick={onClose} aria-label="Close" />
          </div>

          <div className="modal-body p-4">
            {/* POSYNCTIFY FULL ARCHITECTURAL SPECIFICATION */}
            {activeModal === 'posynctify' && (
              <div>
                {/* Live Interactive Production Demo Banner */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning shadow-sm">
                  <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <span className="badge bg-warning text-dark fw-bold">
                          <i className="bi bi-broadcast me-1"></i>LIVE INTERACTIVE PRODUCTION DEMO
                        </span>
                        <span className="badge bg-success text-white fw-bold">● ONLINE / READY</span>
                        <span className="badge bg-dark border border-secondary text-secondary">Evaluator Preset Accounts Available</span>
                      </div>
                      <h5 className="text-warning fw-bold mb-1">POSynctify Live Cloud Showcase</h5>
                      <p className="small text-white-50 mb-0">
                        Experience the live system showcase featuring offline-first IndexedDB resilience, PayMongo QR Ph payment checkout, customer AR credit ledger, customizable financing interest rates, and granular six-layer executive financial analytics.
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <a
                        href="http://i41hiagpd95rj79rh3habdao.187.77.131.56.sslip.io/?fbclid=IwY2xjawVz4clleHRuA2FlbQIxMABwZG9mBWJyaWQRMU1maDVQeGhWUHM0THUxRVpzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfGVMCciOB3Rv_8_DvLZvzVHWoOlqPAR48qTPXHbv9HH-jdL0cE06pzmwydiU_aem_XfZ-dxvXPPA5GOyx2bE6rA#flexibility"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center gap-2 px-3 py-2 text-nowrap shadow"
                      >
                        <i className="bi bi-play-circle-fill"></i>
                        <span>Launch Live Demo ↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Evaluator Preset Accounts Callout */}
                  <div className="mt-3 p-2.5 rounded bg-black border border-secondary small">
                    <div className="d-flex align-items-center gap-2 mb-1 text-warning fw-bold">
                      <i className="bi bi-key-fill"></i>
                      <span>Preset Evaluator Demonstration Credentials (Ready for Instant Login):</span>
                    </div>
                    <div className="row g-2 text-white-50 font-monospace" style={{ fontSize: '0.82rem' }}>
                      <div className="col-md-6">
                        <div className="p-2 rounded bg-dark border border-secondary">
                          <span className="badge bg-primary text-white me-2">ROLE: OWNER / SUPER ADMIN</span>
                          <div><strong>Username:</strong> <span className="text-warning">joshua.parungao</span></div>
                          <div><strong>Password:</strong> <span className="text-warning">password123</span></div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-2 rounded bg-dark border border-secondary">
                          <span className="badge bg-secondary text-white me-2">ROLE: MANAGER / CASHIER</span>
                          <div><strong>Username:</strong> <span className="text-warning">kyle.musngi</span></div>
                          <div><strong>Password:</strong> <span className="text-warning">password123</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <ProjectGallery id="posynctifyCarousel" images={posynctifyImages} />

                {/* Identity & Universal Architecture Banner */}
                <div className="mb-4 text-center">
                  <div
                    className="position-relative overflow-hidden rounded-3 border border-warning shadow d-inline-block w-100"
                    style={{ maxWidth: '820px', backgroundColor: '#050b14' }}
                  >
                    <div className="p-4 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-4">
                      <img
                        src={posynctifyLogo}
                        className="img-fluid rounded"
                        style={{ maxHeight: '180px', objectFit: 'contain', filter: 'drop-shadow(0 0 20px rgba(244, 201, 0, 0.35))' }}
                        alt="POSynctify Universal Cloud POS & Business Management Platform"
                      />
                      <div className="text-start">
                        <span className="badge bg-warning text-dark fw-bold mb-2">UNIVERSAL BUSINESS ARCHITECTURE</span>
                        <h4 className="text-white fw-bold mb-1">POSynctify Platform</h4>
                        <div className="text-warning small fw-bold mb-2">
                          <i className="bi bi-globe me-1"></i>Next-Gen Cloud POS &amp; Business Management System
                        </div>
                        <p className="text-white-50 small mb-0">
                          Engineered with dual operational modalities: pure merchandise retail and wholesale distribution (Without Services) alongside complex diagnostic service repairs and technician job orders (With Services).
                        </p>
                      </div>
                    </div>
                    <div className="p-2 text-center bg-dark border-top border-secondary">
                      <span className="text-warning small fw-bold">
                        <i className="bi bi-check-circle-fill me-1"></i>Cloud Resilience: Offline-First IndexedDB Engine • PayMongo QR Ph • PostgreSQL Relational Hub
                      </span>
                    </div>
                  </div>
                </div>

                {/* Architectural Rationale & Why Offline-First Resiliency */}
                <div className="row g-3 mb-4">
                  <div className="col-lg-6">
                    <div className="p-3 rounded bg-dark border border-secondary h-100">
                      <h5 className="text-warning fw-bold mb-2">
                        <i className="bi bi-cpu-fill me-2"></i>Engineering Rationale: Why Offline-First Resiliency?
                      </h5>
                      <p className="text-white-50 small mb-2">
                        Retail checkout lines cannot tolerate latency or internet disconnects. Standard cloud-dependent POS systems freeze the moment an ISP experiences packet loss, causing checkout bottlenecks and loss of sales.
                      </p>
                      <p className="text-white-50 small mb-2">
                        <strong>The Architectural Solution:</strong> POSynctify implements an <em>offline-first IndexedDB transactional engine</em> paired with Dexie.js. Sales transactions, product lookups, and cart manipulations occur locally in the client browser with sub-millisecond response times.
                      </p>
                      <div className="p-2 rounded bg-black border border-secondary small">
                        <div className="text-warning fw-bold mb-1"><i className="bi bi-check2-circle me-1"></i>Key Architectural Advantages:</div>
                        <div className="text-white-50">• <strong>Microsecond Checkout Response:</strong> Local reads and writes eliminate cloud network round-trip ping.</div>
                        <div className="text-white-50">• <strong>Background Delta Synchronization:</strong> Transactions automatically queue in IndexedDB and reconcile with PostgreSQL upon reconnect.</div>
                        <div className="text-white-50">• <strong>Total Fault Tolerance:</strong> Business operations continue uninterrupted during internet outages or cloud maintenance.</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="p-3 rounded bg-dark border border-secondary h-100">
                      <h6 className="text-warning fw-bold mb-2">
                        <i className="bi bi-gear-wide-connected me-2"></i>Full Technical Specifications
                      </h6>
                      <div className="row g-2 small">
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Frontend Core:</strong> React 19 SPA, Vite, Tailwind CSS, Lucide Icons</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Backend API:</strong> Node.js, Express.js REST Core, JWT Bearer Auth</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Database &amp; ORM:</strong> PostgreSQL 16, Prisma ORM (ACID Guarantees)</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Client Cache:</strong> IndexedDB (Dexie engine) with background sync</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Digital Payments:</strong> PayMongo QR Ph (BSP National Standard QR)</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Notifications:</strong> Gmail SMTP TLS for Warranty e-Receipts</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Cloud Orchestration:</strong> Docker, Coolify Linux VPS Hosting</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Printing &amp; Peripherals:</strong> ESC/POS Thermal Printing, USB Scanners</div>
                        </div>
                      </div>
                      <div className="mt-3 p-2 rounded bg-black border border-warning small">
                        <span className="text-warning fw-bold">Live VPS Infrastructure:</span> Fully deployed via containerized Docker services managed by Coolify on a dedicated high-performance Linux VPS.
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5 CORE BUSINESS LOGIC ENGINES */}
                <div className="mb-4">
                  <h5 className="text-warning fw-bold mb-3">
                    <i className="bi bi-diagram-3-fill me-2"></i>5 Core Business Logic Engines &amp; Mission-Critical Data Pipelines
                  </h5>
                  <div className="row g-3">
                    {/* Engine 1 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-shuffle me-2"></i>1. Universal Dual-Mode Business Architecture
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Engineered to support any commercial enterprise through toggleable operational paradigms:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Without Services (Pure Retail &amp; Wholesale):</strong> Optimized for high-throughput scanning, barcode lookups, inventory reorder alerts, and customer volume tier pricing. Ideal for computer stores, hardware supplies, and retail marts.</div>
                          <div className="mt-1">• <strong>With Services (Repair &amp; Diagnostics):</strong> Integrates job ticketing, technician labor tracking, intake condition checklists, warranty verification, and repair parts deduction. Ideal for device repair shops, auto diagnostic hubs, and electronics service centers.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 2 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-calculator me-2"></i>2. Double-Entry Customer Ledger &amp; Dynamic Markups
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Maintains bulletproof financial accuracy and pricing agility across all catalog items:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Dynamic Cost Markups:</strong> Automated base SRP computation based on customizable markup formulas: <code>Cost + Markup % = Base Selling Price</code>.</div>
                          <div className="mt-1">• <strong>Double-Entry Ledger Integrity:</strong> Every customer transaction, down payment, installment credit, and adjustment is recorded with balanced debit and credit entries.</div>
                          <div className="mt-1">• <strong>Customer Statement Exports:</strong> 1-click generation of customer account statements showing total debits, payments, and real-time outstanding balances.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 3 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-calendar3 me-2"></i>3. Accounts Receivable (AR) &amp; Configurable Financing Interest
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Flexible financing calculation engine for installment sales and customer credit plans:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Configurable Interest Rates:</strong> Store administrators can configure dynamic monthly interest rates (e.g., 2.5%, 3%, 5%) tailored to 3, 6, 12, or 24-month term structures.</div>
                          <div className="mt-1">• <strong>Automated Amortization Schedules:</strong> Automatically splits total principal and financing charges into monthly payment schedules with due dates.</div>
                          <div className="mt-1">• <strong>Late Penalty Recalculation:</strong> Grace period management and automated compounding penalties for overdue installment cycles.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 4 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-graph-up-arrow me-2"></i>4. Six-Layer Executive Profitability Matrix &amp; AR Aging
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Deep financial visibility providing executives with granular operational insights:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Six-Layer Profitability Decomposition:</strong> Real-time tracking of Gross Sales, Supplier Cost of Goods Sold (COGS), Operating Expenses, Net Cash Flow, Financing Interest Earnings, and Realized Net Profit.</div>
                          <div className="mt-1">• <strong>AR Aging Risk Buckets:</strong> Automated segmentation of receivables across <code>Current</code>, <code>1–30 Days</code>, <code>31–60 Days</code>, <code>61–90 Days</code>, <code>91–120 Days</code>, and <code>120+ Days Overdue</code>.</div>
                          <div className="mt-1">• <strong>Disposal &amp; Shrinkage Tracking:</strong> Audited logs for damaged stock write-offs and store warranty claims.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 5 */}
                    <div className="col-12">
                      <div className="p-3 rounded bg-dark border border-secondary">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-shield-lock me-2"></i>5. Employee Role Governance, Cashier Overrides &amp; Technician Commission Tracking
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Comprehensive workforce management enforcing strict operational boundaries and motivational commissions:
                        </p>
                        <div className="row g-2 text-light small ps-2">
                          <div className="col-md-4">
                            <strong>• 5-Tier Role-Based Security:</strong> Distinct permission sets for Super Admin, Business Owner, Store Manager, Cashier, and Technician.
                          </div>
                          <div className="col-md-4">
                            <strong>• Supervisor Cashier Overrides:</strong> Privileged supervisor authorization codes required for cart line-item price adjustments, cart voids, and discount waivers.
                          </div>
                          <div className="col-md-4">
                            <strong>• Technician Commission Engine:</strong> Automated commission schedules tied to service job completions, calculating gross payouts directly into payroll summaries.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CLOUD & SYNC TOPOLOGY DIAGRAM */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning">
                  <h6 className="text-warning fw-bold mb-2"><i className="bi bi-cloud-check-fill me-2"></i>Cloud &amp; Offline Sync Topology</h6>
                  <div className="p-3 rounded bg-black border border-secondary text-center">
                    <pre className="text-warning small mb-0 font-monospace" style={{ lineHeight: 1.4, overflowX: 'auto', textAlign: 'left', display: 'inline-block' }}>
                      {`+---------------------------------------------------------------------------------------------------+
|                        POSYNCTIFY DISTRIBUTED HYBRID CLOUD & OFFLINE TOPOLOGY                     |
+---------------------------------------------------------------------------------------------------+
                                                   |
                         +-------------------------+-------------------------+
                         |                                                   |
                         v                                                   v
  +---------------------------------------------+     +---------------------------------------------+
  |        CLIENT TERMINAL (ONLINE / OFFLINE)   |     |             PAYMENT & SMTP GATEWAYS         |
  |  App:  React 19 SPA (Vite + Tailwind CSS)   |     |  Gateway: PayMongo National QR Ph API       |
  |  Sync: Dexie.js Engine + IndexedDB Storage  |     |  Email:   Gmail SMTP TLS Gateway            |
  |  IO:   ESC/POS Thermal & Barcode Scanners   |     |  Output:  Instant Dynamic QR & e-Receipts    |
  |  Feat: Zero-Lag Offline Cashier Operations  |     +---------------------------------------------+
  +---------------------------------------------+                            ^
                         |                                                   |
                         | HTTPS REST / Bearer JWT Delta Sync                |
                         v                                                   |
  +--------------------------------------------------------------------------+--+
  |              PRODUCTION CLOUD BACKEND (DOCKER / COOLIFY VPS HOSTING)        |
  |  Server: Node.js Express REST Core (Port 5000 / SSL Proxy)                  |
  |  ORM:    Prisma ORM with Strict ACID Transaction Isolation                  |
  |  DB:     PostgreSQL 16 Relational Cluster (Products, Ledgers, AR, Orders)   |
  |  Worker: Automated Shift Reconciliations, AR Aging & Daily Summary Audits   |
  +-----------------------------------------------------------------------------+`}
                    </pre>
                  </div>
                </div>
              </div>
            )}

                        {/* ARUNAFELTZ CLIENT SPECIFICATION */}
            {activeModal === 'arunafeltz' && (
              <div>
                <ProjectGallery id="arunafeltzCarousel" images={arunafeltzImages} />

          {/* Physical Production Storefront Banner */}
          <div className="mb-4 text-center">
            <div className="position-relative overflow-hidden rounded-3 border border-warning shadow d-inline-block w-100"
              style={{ maxWidth: '720px', backgroundColor: '#000' }}>
              <img src="/src/assets/images/projects/arunafeltz/banner.jpg" className="img-fluid w-100"
                style={{ objectFit: 'contain', maxHeight: '360px' }}
                alt="Arunafeltz Computer Parts & Accessories — San Fernando & Dau Branches" />
              <div className="p-2 text-center bg-dark border-top border-secondary">
                <span className="text-warning small fw-bold">Commercial Production Deployment: San Fernando & Dau
                  (Mabalacat), Pampanga Branches</span>
              </div>
            </div>
          </div>

          {/* Commercial Client Turnover & Data Privacy Notice */}
          <div className="p-3 mb-4 rounded bg-dark border border-warning shadow-sm">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
              <div>
                <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                  <span className="badge bg-danger text-white fw-bold"><i
                      className="bi bi-file-earmark-lock-fill me-1"></i>COMMERCIAL TURNOVER & NDA</span>
                  <span className="badge bg-dark border border-secondary text-secondary">Physical Stores: San Fernando &
                    Dau, Pampanga</span>
                  <span className="badge bg-warning text-dark fw-bold"><i className="bi bi-shield-lock-fill me-1"></i>LOCKED
                    LOGIN PORTAL</span>
                </div>
                <h6 className="text-warning fw-bold mb-1">Active Client Production System & Security-Locked Login Portal
                </h6>
                <p className="small text-white-50 mb-0">
                  This enterprise ERP platform is in active commercial operation across physical retail computer
                  branches under a formal client turnover and confidentiality agreement. The live system entrance is
                  <strong>strictly locked and secured</strong> with multi-branch authentication to protect store
                  financials, real-time inventory assets, and customer privacy. Visitors may access the live portal
                  gateway to verify active production deployment, while complete functional walkthroughs, database
                  schemas, and administrative capabilities are demonstrated during technical interviews.
                </p>
              </div>
              <div className="d-flex flex-column gap-1 flex-shrink-0 align-items-md-end">
                <a href="https://arunafeltzcomputerpos.cloud/" target="_blank" rel="noopener noreferrer"
                  className="btn btn-outline-warning fw-bold text-nowrap d-inline-flex align-items-center gap-1 shadow-sm px-3 py-2">
                  <i className="bi bi-box-arrow-up-right"></i><span>Production Portal</span>
                </a>
                <span className="text-secondary" style={{ fontSize: '0.72rem' }}><i className="bi bi-shield-lock me-1"></i>Secured
                  Login Gateway</span>
              </div>
            </div>
          </div>

          {/* Project Summary & Full Technical Specifications */}
          <div className="row g-3 mb-4">
            <div className="col-lg-6">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <h5 className="text-warning fw-bold mb-2">Overall System Architecture & Scope</h5>
                <p className="text-white-50 small mb-2">
                  <strong>Arunafeltz</strong> is a custom, commercial-grade cloud Enterprise Resource Planning (ERP) and
                  Point of Sale (POS) system unifying all retail, service, and supply chain operations for computer
                  hardware enterprises across physical branches (San Fernando & Dau, Pampanga).
                </p>
                <p className="text-white-50 small mb-2">
                  The platform integrates 12 mission-critical operational domains into one cohesive system: fast POS
                  counter cashiering, unit-level serialized barcode tracking, inter-branch logistics, supplier POs &
                  receiving, custom PC building, technical repair job orders, AR credit/installment financing, warranty
                  claims, shift cash box auditing, sales commissions, and executive P&L intelligence.
                </p>
                <p className="text-white-50 small mb-0">
                  <strong>Privacy & Access Security:</strong> Features a secured, locked login gateway enforcing 5-tier
                  Role-Based Access Control (RBAC) and database-level branch isolation to guarantee 100% data security,
                  commercial privacy, and operational integrity.
                </p>

                    {/* Verified Client & Enterprise Ownership Callout */}
                    <div className="mt-3 p-3 rounded bg-black border border-warning d-flex align-items-center gap-3">
                      <i className="bi bi-patch-check-fill text-warning fs-3 flex-shrink-0" />
                      <div>
                        <div className="text-warning fw-bold small text-uppercase">Verified Client &amp; Enterprise Owner</div>
                        <div className="text-light fw-bold">Mylene Bambie Malit <span className="badge bg-warning text-dark ms-2">Owner / Client</span></div>
                        <div className="text-white-50 small">
                          Businesswoman &bull; Contact: <a href="tel:09190808975" className="text-warning text-decoration-none fw-semibold">0919-080-8975</a>
                        </div>
                      </div>
                    </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <h6 className="text-warning fw-bold mb-2">Full Technical Specifications</h6>
                <div className="row g-2 small">
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Frontend:</strong> React 18 SPA, Vite,
                      Tailwind CSS v4, Lucide Icons</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Backend:</strong> Node.js, Express.js
                      (Modular Services), REST API</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Database:</strong> PostgreSQL, Prisma ORM,
                      Interactive Transactions</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Security:</strong> 5-Tier RBAC, Multi-Branch
                      Isolation, JWT & Bcrypt</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">OmniSearch:</strong> Command Palette (Ctrl+K)
                      System-Wide Fuzzy Search</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Formulas:</strong> Settings-Driven AR Installment, Markup % & Commissions</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Master Data:</strong> Full File Maintenance (Items, Brands, Suppliers, Customers)</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Backups:</strong> Automated & On-Demand Database Backups & Snapshots</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Printing:</strong> Direct ESC/POS Thermal
                      80mm/58mm, Barcode Scanner</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-secondary"><strong className="text-light">Exports:</strong> Client-side Excel (.xlsx
                      via ExcelJS), Vector PDF</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comprehensive Financial, Cash & Transactional Ledgers */}
          <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
            <div>
              <h5 className="text-warning fw-bold mb-0">Financial, Cash & Transactional Ledgers</h5>
              <span className="text-white-50 small">Automated Double-Entry Principles, Drawer Balancing & Real-Time
                Accounting</span>
            </div>
            <span className="badge bg-danger text-white fw-bold"><i className="bi bi-journal-check me-1"></i>ACID-COMPLIANT
              LEDGERS</span>
          </div>

          <div className="row g-3 mb-4">
            {/* Ledger 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-warning h-100">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h6 className="text-warning fw-bold mb-0">1. Split-Payment Sales Ledger</h6>
                  <span className="badge bg-black border border-secondary text-secondary small">POS & Sales</span>
                </div>
                <p className="small text-white-50 mb-2">
                  Tracks multi-tender payments per receipt (Cash, GCash, Bank Transfer, PDC/Cheque, AR Credit). Records
                  exact transaction timestamps, assigned cashier, sales agent attribution, and discount structures.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Audited Voids:</strong> Non-destructive cancellations with reverse
                    stock & cash journaling</li>
                  <li>• <strong className="text-light">Multi-Tier Pricing:</strong> Automated tier selection (Tier 1 Cash
                    Discount to Tier 5 Wholesale)</li>
                </ul>
              </div>
            </div>

            {/* Ledger 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-warning h-100">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h6 className="text-warning fw-bold mb-0">2. Accounts Receivable (AR) & Credit Ledger</h6>
                  <span className="badge bg-black border border-secondary text-secondary small">Installment Formulas</span>
                </div>
                <p className="small text-white-50 mb-2">
                  Customer-level credit lines and installment schedules (Month 3 to 12) powered by <strong>settings-driven computation formulas</strong> for interest rates, financing fees, and amortization.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Formula Calculations:</strong> Automated monthly amortization schedules, downpayments, and float absorption fees</li>
                  <li>• <strong className="text-light">SOA Engine:</strong> Live Statement of Account (SOA) generation, collection posting, and float reconciliation</li>
                </ul>
              </div>
            </div>

            {/* Ledger 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-warning h-100">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h6 className="text-warning fw-bold mb-0">3. Cash Box & Drawer Shift Ledger</h6>
                  <span className="badge bg-black border border-secondary text-secondary small">Cash Balancing</span>
                </div>
                <p className="small text-white-50 mb-2">
                  Live cash drawer monitoring from morning opening float to day-end cash reconciliation. Direct cash
                  linkage logs all cash-in (sales, collections) and cash-out (expenses, petty cash).
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Variance Ledger:</strong> Over/Short discrepancy logging with reason
                    and supervisor sign-off</li>
                  <li>• <strong className="text-light">Shift Handovers:</strong> Drawer snapshots and auditable mid-day cash
                    adjustments</li>
                </ul>
              </div>
            </div>

            {/* Ledger 4 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-warning h-100">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h6 className="text-warning fw-bold mb-0">4. Serialized Stock Movement Ledger</h6>
                  <span className="badge bg-black border border-secondary text-secondary small">WMS Inventory</span>
                </div>
                <p className="small text-white-50 mb-2">
                  Every unit-level serial number is tracked chronologically from PO receiving, transfer dispatch, sales
                  deduction, repair pull-out, to customer warranty replacement.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Zero Leakage:</strong> Prevents duplicate serial ingestion and
                    phantom inventory</li>
                  <li>• <strong className="text-light">Stock Adjustments:</strong> Physical count reconciliation with
                    audited write-offs</li>
                </ul>
              </div>
            </div>

            {/* Ledger 5 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-warning h-100">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h6 className="text-warning fw-bold mb-0">5. Employee Commissions & Incentive Ledger</h6>
                  <span className="badge bg-black border border-secondary text-secondary small">Staff Payroll / Cuts</span>
                </div>
                <p className="small text-white-50 mb-2">
                  Dynamic automated commission engine calculating cuts per sales agent, repair technician labor fee, and
                  custom PC builder assembly fee based on branch settings.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Claim Approvals:</strong> Strict claim submission, admin review, and
                    payout disbursement</li>
                  <li>• <strong className="text-light">Auto-Reversals:</strong> Automatic commission clawbacks when sales
                    are voided</li>
                </ul>
              </div>
            </div>

            {/* Ledger 6 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-warning h-100">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h6 className="text-warning fw-bold mb-0">6. Immutable System Audit Ledger</h6>
                  <span className="badge bg-black border border-secondary text-secondary small">Enterprise Governance</span>
                </div>
                <p className="small text-white-50 mb-2">
                  Complete, tamper-evident audit trail logging every write mutation: user ID, role, branch, IP address,
                  timestamp, table, and full JSON before/after state snapshots.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Security Compliance:</strong> Tracks price changes, stock overrides,
                    voids, and logins</li>
                  <li>• <strong className="text-light">Forensic Accountability:</strong> Transparent trace for multi-branch
                    store operations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full Core Engineering Modules */}
          <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
            <h5 className="text-warning fw-bold mb-0">Full System Modules & Operational Capabilities</h5>
            <span className="badge bg-dark border border-warning text-warning small">15 Integrated Business & Infrastructure Domains</span>
          </div>

          <div className="row g-3 mb-4">
            {/* Module 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">01</span>
                  <h6 className="text-warning fw-bold mb-0">POS Cashiering & OmniSearch (Ctrl+K)</h6>
                </div>
                <p className="small text-white-50 mb-2">
                  High-speed cashier terminal featuring the system-wide <strong>OmniSearch Command Palette
                    (Ctrl+K)</strong> for instant fuzzy lookup across products, barcodes, serial numbers, and customers.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Dynamic Markup %:</strong> Per-item custom markup percentage input
                    with live margin recalculation</li>
                  <li>• <strong className="text-light">Editable Formulas:</strong> Settings-driven dynamic computation
                    formulas for pricing, tier discounts, and fee structures</li>
                  <li>• <strong className="text-light">Split Payments:</strong> Cash, GCash, bank transfer, cheque, and AR
                    credit in a single transaction</li>
                </ul>
              </div>
            </div>

            {/* Module 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">02</span>
                  <h6 className="text-warning fw-bold mb-0">Serialized Inventory & WMS</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  100% auditable unit-level serial number lifecycle (Available, Sold, Transferred, Defective, Replaced)
                  preventing inventory leakage, serial collisions, and phantom stock across all branches.
                </p>
              </div>
            </div>

            {/* Module 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">03</span>
                  <h6 className="text-warning fw-bold mb-0">Inter-Branch Stock Transfers</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Traceable multi-step logistics state machine: Transfer Request &rarr; Approval &rarr;
                  Dispatch/In-Transit &rarr; Receive with physical serial verification, eliminating cross-branch loss.
                </p>
              </div>
            </div>

            {/* Module 4 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">04</span>
                  <h6 className="text-warning fw-bold mb-0">Procurement & Receivings (SCM)</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Supplier catalog management, Purchase Orders (PO lifecycle), batch receivings with instant barcode
                  serial allocation, cost basis tracking, and Supplier Returns (RTV) with credit memos.
                </p>
              </div>
            </div>

            {/* Module 5 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">05</span>
                  <h6 className="text-warning fw-bold mb-0">Service & Repair Job Orders</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Full technical repair ticketing: device intake, diagnostics, technician assignment, replacement parts
                  deduction with markup, repair notes, customer claiming, and backjob tracking.
                </p>
              </div>
            </div>

            {/* Module 6 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">06</span>
                  <h6 className="text-warning fw-bold mb-0">Quotation Engine & Formula Pricing</h6>
                </div>
                <p className="small text-white-50 mb-2">
                  Formal commercial quotation builder with <strong>per-item editable Markup %</strong> and configurable
                  formula calculations. Masks internal tier labels on official customer-facing PDFs.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">1-Click POS Conversion:</strong> Idempotent transfer into active POS
                    cart with stock validation</li>
                  <li>• <strong className="text-light">Formula Engine:</strong> Dynamically calculates gross margins, markup
                    cuts, and taxes</li>
                  <li>• <strong className="text-light">Full Sync:</strong> Automated status tracking and void
                    synchronization across transactions</li>
                </ul>
              </div>
            </div>

            {/* Module 7 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">07</span>
                  <h6 className="text-warning fw-bold mb-0">Custom PC Builder Matrix</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Interactive rig configurator validating component availability (CPU, Motherboard, GPU, RAM, Storage,
                  PSU, Chassis), single-transaction stock deduction, and builder commission attribution.
                </p>
              </div>
            </div>

            {/* Module 8 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">08</span>
                  <h6 className="text-warning fw-bold mb-0">AR Financing & Installment Formulas</h6>
                </div>
                <p className="small text-white-50 mb-2">
                  In-house customer credit and 3rd-party installment financing (Home Credit, Credit Card) powered by <strong>settings-driven computation formulas</strong> for interest rates, term schedules, downpayments, and monthly amortization.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Amortization Formulas:</strong> Configurable monthly terms, financing fees, and float absorption calculations</li>
                  <li>• <strong className="text-light">Collections & SOA:</strong> Statement of Account (SOA) printing, collection posting, and bad debt declaration</li>
                </ul>
              </div>
            </div>

            {/* Module 9 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">09</span>
                  <h6 className="text-warning fw-bold mb-0">Warranty & RMA Management</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Serial-linked warranty validation, supplier RMA dispatch tracking, customer replacement unit issuance,
                  and warranty service history linked to original sales receipts.
                </p>
              </div>
            </div>

            {/* Module 10 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">10</span>
                  <h6 className="text-warning fw-bold mb-0">Cash Box & Drawer Shifts</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Shift drawer management: morning opening float, authorized cash in / cash out recording, day-end
                  balancing, over/short variance logging, and immutable cash transaction audit.
                </p>
              </div>
            </div>

            {/* Module 11 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">11</span>
                  <h6 className="text-warning fw-bold mb-0">Sales Incentives & Commissions</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  Configurable incentive percentage matrix: automated commission calculations per sales staff, repair
                  technician, and PC builder with claim submission, approvals, and payout records.
                </p>
              </div>
            </div>

            {/* Module 12 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">12</span>
                  <h6 className="text-warning fw-bold mb-0">Executive Analytics & Reports</h6>
                </div>
                <p className="small text-white-50 mb-0">
                  6-Layer Executive business intelligence: real-time Profit & Loss (P&L), gross margin calculations, AR
                  aging analysis, product profitability matrix, and one-click Excel (.xlsx) export.
                </p>
              </div>
            </div>

            {/* Module 13 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">13</span>
                  <h6 className="text-warning fw-bold mb-0">Master Data & File Maintenance</h6>
                </div>
                <p className="small text-white-50 mb-2">
                  Centralized masterfile maintenance for complete enterprise catalog control: categories, brands, product models, serialized SKUs, and units of measure.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Entity Profiles:</strong> Suppliers & payment terms, customer credit limits, and branch locations</li>
                  <li>• <strong className="text-light">RBAC Roles:</strong> Granular staff permissions, encoder audit tags, and branch assignments</li>
                </ul>
              </div>
            </div>

            {/* Module 14 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">14</span>
                  <h6 className="text-warning fw-bold mb-0">Automated Database Backups & Recovery</h6>
                </div>
                <p className="small text-white-50 mb-2">
                  Mission-critical disaster recovery infrastructure safeguarding financial, inventory, and transaction records against data loss or server outages.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Automated Routines:</strong> Scheduled periodic PostgreSQL database dumps (<code>pg_dump</code>) & state snapshots</li>
                  <li>• <strong className="text-light">Point-in-Time Recovery:</strong> One-click manual backup download and auditable rollback capability</li>
                </ul>
              </div>
            </div>

            {/* Module 15 */}
            <div className="col-md-6 col-lg-4">
              <div className="p-3 rounded bg-dark border border-secondary h-100">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-warning text-dark fw-bold">15</span>
                  <h6 className="text-warning fw-bold mb-0">Settings & Formula Configuration Engine</h6>
                </div>
                <p className="small text-white-50 mb-2">
                  Enterprise control panel eliminating hardcoded logic: owners dynamically customize formulas for markups, tiered prices, installment rates, and staff commissions.
                </p>
                <ul className="list-unstyled small text-secondary mb-0">
                  <li>• <strong className="text-light">Dynamic Rates:</strong> Configurable percentage matrices for sales staff, repair technicians & PC builders</li>
                  <li>• <strong className="text-light">Branch Settings:</strong> Receipt headers, VAT/tax parameters, and cash drawer variance thresholds</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Challenges & Architecture */}
          <h5 className="text-warning fw-bold mb-3">Enterprise Engineering Highlights & Data Integrity</h5>
          <div className="p-3 rounded bg-dark border border-secondary">
            <ul className="small text-white-50 mb-0 ps-3">
              <li className="mb-2">
                <strong className="text-warning">Atomic Database Transactions:</strong> Leveraged Prisma interactive
                transactions (<code>prisma.$transaction</code>) ensuring multi-step inventory deductions, serial status
                transitions, payment ledgers, and technician incentives succeed or fail together atomically.
              </li>
              <li className="mb-2">
                <strong className="text-warning">Strict Multi-Branch Isolation & RBAC:</strong> Enforced backend
                authorization restricting branch-scoped personnel (Cashiers, Technicians, Admins) strictly to their
                active branch, while allowing Super Owners enterprise-wide governance.
              </li>
              <li className="mb-2">
                <strong className="text-warning">Concurrency Control & Race Condition Prevention:</strong> Implemented
                row-level locking (<code>SELECT ... FOR UPDATE</code>) on serialized items, transfer dispatches, and
                credit collections to prevent race conditions during high-volume cashier traffic.
              </li>
              <li className="mb-0">
                <strong className="text-warning">High-Throughput Keyboard-First UX:</strong> Engineered lightweight
                debounced typeahead autocompletes with arrow key/Enter navigation and Omnisearch (Ctrl+K), maximizing
                throughput for cashier and inventory encoders.
              </li>
            </ul>
          </div>
        
              </div>
            )}

            {activeModal === 'medc' && (
              <div>
                <ProjectGallery id="medcCarousel" images={medcImages} />

                {/* Physical Production Storefront & Identity Banner */}
                <div className="mb-4 text-center">
                  <div
                    className="position-relative overflow-hidden rounded-3 border border-info shadow d-inline-block w-100"
                    style={{ maxWidth: '760px', backgroundColor: '#050b14' }}
                  >
                    <div className="p-4 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-4">
                      <img
                        src="/src/assets/images/projects/medc/logo.png"
                        className="img-fluid rounded"
                        style={{ maxHeight: '180px', objectFit: 'contain', filter: 'drop-shadow(0 0 20px rgba(13, 202, 240, 0.35))' }}
                        alt="MedC Drugstore and Medical Supplies"
                      />
                      <div className="text-start">
                        <span className="badge bg-info text-dark fw-bold mb-2">COMMERCIAL ON-PREMISE PRODUCTION</span>
                        <h4 className="text-white fw-bold mb-1">MedC Drugstore &amp; Medical Supplies</h4>
                        <div className="text-info small fw-bold mb-2">
                          <i className="bi bi-geo-alt-fill me-1"></i>McArthur Highway, Dolores, City of San Fernando, Pampanga
                        </div>
                        <p className="text-white-50 small mb-0">
                          High-throughput pharmaceutical retail hub operating mission-critical inventory, batch expiry quarantine, and rapid cashier counters across physical store terminals.
                        </p>
                        {/* Verified Store Owner Callout */}
                        <div className="mt-2.5 p-2 rounded bg-black border border-info d-flex align-items-center gap-2">
                          <i className="bi bi-patch-check-fill text-info fs-5 flex-shrink-0" />
                          <div className="text-start">
                            <div className="d-flex align-items-center gap-2">
                              <span className="text-light fw-bold" style={{ fontSize: '0.85rem' }}>Shiem Mas Sison</span>
                              <span className="badge bg-info text-dark fw-bold" style={{ fontSize: '0.65rem' }}>Owner / Client</span>
                            </div>
                            <div className="text-white-50" style={{ fontSize: '0.75rem' }}>
                              Businessman &bull; Contact: <a href="tel:09615413646" className="text-info text-decoration-none fw-semibold">0961-541-3646</a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-2 text-center bg-dark border-top border-secondary">
                      <span className="text-info small fw-bold">
                        <i className="bi bi-hdd-network me-1"></i>On-Premise LAN Multi-Terminal Deployment: Central Store Server • Cashier Terminal • Pharmacist Admin Station
                      </span>
                    </div>
                  </div>
                </div>

                {/* Commercial Client Turnover & Data Privacy Notice */}
                <div className="p-3 mb-4 rounded bg-dark border border-info shadow-sm">
                  <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <span className="badge bg-danger text-white fw-bold">
                          <i className="bi bi-file-earmark-lock-fill me-1"></i>COMMERCIAL TURNOVER &amp; STRICT NDA
                        </span>
                        <span className="badge bg-dark border border-secondary text-secondary">Location: Dolores, CSFP</span>
                        <span className="badge bg-info text-dark fw-bold">
                          <i className="bi bi-shield-shaded me-1"></i>AIR-GAPPED LAN SECURITY
                        </span>
                      </div>
                      <h6 className="text-info fw-bold mb-1">Active Client Production System &amp; Data Confidentiality Notice</h6>
                      <p className="small text-white-50 mb-0">
                        This custom enterprise pharmaceutical ERP and POS system is in continuous active operation on client premises under a formal commercial turnover agreement. In compliance with strict pharmaceutical client privacy, patient prescription data protection, and commercial non-disclosure terms, the system is <strong>strictly deployed on-premise over an isolated local area network (LAN)</strong> without public web endpoints. Complete architectural workflows, database migrations, unit conversion algorithms, and source code modules are demonstrated via technical presentations and portfolio review sessions.
                      </p>
                    </div>
                    <div className="d-flex flex-column gap-1 flex-shrink-0 align-items-md-end">
                      <div className="btn btn-outline-info fw-bold text-nowrap d-inline-flex align-items-center gap-1 shadow-sm px-3 py-2 disabled" style={{ opacity: 0.9, cursor: 'default' }}>
                        <i className="bi bi-shield-check"></i><span>100% On-Premise LAN</span>
                      </div>
                      <span className="text-secondary" style={{ fontSize: '0.72rem' }}>
                        <i className="bi bi-hdd-fill me-1"></i>Zero Cloud Outage Risk
                      </span>
                    </div>
                  </div>
                </div>

                {/* Architectural Rationale & Why LAN-Based */}
                <div className="row g-3 mb-4">
                  <div className="col-lg-6">
                    <div className="p-3 rounded bg-dark border border-secondary h-100">
                      <h5 className="text-info fw-bold mb-2">
                        <i className="bi bi-cpu-fill me-2"></i>Engineering Rationale: Why an Offline-First LAN Suite?
                      </h5>
                      <p className="text-white-50 small mb-2">
                        Unlike traditional web-based retail systems, retail drugstores require <strong>zero-downtime fault tolerance</strong>. Internet service outages (ISP drops, DNS failures, latency spikes) immediately halt customer checkouts, leading to lost revenue and customer frustration.
                      </p>
                      <p className="text-white-50 small mb-2">
                        <strong>The Engineering Solution:</strong> MedC was engineered as an <em>on-premise distributed LAN suite</em>. The central backend server, high-speed SQLite database engine, and frontend Electron workstations run entirely within the physical building's Gigabit network.
                      </p>
                      <div className="p-2 rounded bg-black border border-secondary small">
                        <div className="text-info fw-bold mb-1"><i className="bi bi-check2-circle me-1"></i>Key Architectural Advantages:</div>
                        <div className="text-white-50">• <strong>Microsecond Barcode Response:</strong> Immediate barcode lookup with zero internet round-trip ping.</div>
                        <div className="text-white-50">• <strong>Zero Cloud Overhead:</strong> Eliminates perpetual monthly cloud hosting bills and third-party SaaS vendor lock-in.</div>
                        <div className="text-white-50">• <strong>Data Sovereignty:</strong> All customer ledgers, daily sales, and supplier costs remain securely inside store premises.</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="p-3 rounded bg-dark border border-secondary h-100">
                      <h6 className="text-info fw-bold mb-2">
                        <i className="bi bi-gear-wide-connected me-2"></i>Full Technical Specifications
                      </h6>
                      <div className="row g-2 small">
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Desktop Runtime:</strong> Electron (Chromium &amp; Node.js IPC), NSIS Password Installers</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Frontend Core:</strong> React 18 SPA, Vite, Modular CSS, Lucide Icons</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Backend API:</strong> Express.js REST Core, Custom Migration Runner, Log Rotator</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Database:</strong> SQLite with WAL Mode (Concurrent Read/Write), Automated Backups</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Networking:</strong> Cross-Subnet LAN Binding (0.0.0.0:3000), Local Static IP Routing</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Search Engine:</strong> 1-Char Sub-Second Multi-Column OmniSearch (Name, SKU, Barcode)</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Hardware/Peripherals:</strong> Direct ESC/POS Thermal Receipt (80mm/58mm), Laser Scanners</div>
                        </div>
                        <div className="col-sm-6">
                          <div className="text-secondary"><strong className="text-light">Document Exports:</strong> Styled Excel (.xlsx via ExcelJS), Vector PDF, DOCX Engine</div>
                        </div>
                      </div>
                      <div className="mt-3 p-2 rounded bg-black border border-info small">
                        <span className="text-info fw-bold">Package Security:</span> Built with custom NSIS installer authorization gates preventing unauthorized extraction and ensuring dedicated hardware binding during client deployment.
                      </div>
                    </div>
                  </div>
                </div>

                {/* OFFICIAL ENTERPRISE DESKTOP RELEASE PACKAGES (VERIFIED EXEs - NOT DOWNLOADABLE) */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning shadow-sm">
                  <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <span className="badge bg-warning text-dark fw-bold"><i className="bi bi-shield-lock-fill me-1"></i>PROPRIETARY CLIENT PACKAGES</span>
                        <span className="badge bg-danger text-white fw-bold">● NOT PUBLICLY DOWNLOADABLE</span>
                        <span className="badge bg-dark border border-secondary text-secondary">v2.1.1 Production Release Binaries</span>
                      </div>
                      <h5 className="text-warning fw-bold mb-0">
                        <i className="bi bi-file-earmark-binary-fill me-2"></i>Official Enterprise Desktop Executable Packages (3 LAN Apps)
                      </h5>
                      <span className="text-white-50 small">Production-ready Windows x64 NSIS installers with password authorization gates and client hardware binding.</span>
                    </div>
                    <span className="badge bg-black border border-warning text-warning px-3 py-2">
                      <i className="bi bi-lock-fill me-1"></i>Licensed Client Deliverables
                    </span>
                  </div>

                  <div className="row g-3 mb-3">
                    {/* EXE 1: MEDC.S-Server-Setup-2.1.1.exe */}
                    <div className="col-md-4">
                      <div className="p-3 rounded bg-black border border-secondary h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="badge bg-info text-dark fw-bold">SERVER DAEMON</span>
                            <span className="text-secondary small font-monospace">114.8 MB</span>
                          </div>
                          <h6 className="text-white fw-bold mb-1 font-monospace text-break" style={{ fontSize: '0.88rem' }}>
                            <i className="bi bi-filetype-exe text-info me-1"></i>MEDC.S-Server-Setup-2.1.1.exe
                          </h6>
                          <div className="text-white-50 small mb-2">Central Express REST Server, SQLite WAL Engine &amp; Desktop Tray Controller</div>
                          <div className="p-2 rounded bg-dark border border-secondary mb-3 small font-monospace text-secondary" style={{ fontSize: '0.72rem', wordBreak: 'break-all' }}>
                            <div className="text-white-50 fw-bold">SHA-256 Checksum:</div>
                            392440aebb2f358fc75a3b51d79dd903...
                          </div>
                        </div>
                        <div>
                          <button type="button" className="btn btn-outline-secondary btn-sm w-100 fw-bold d-flex align-items-center justify-content-center gap-1" disabled style={{ cursor: 'not-allowed', opacity: 0.75 }}>
                            <i className="bi bi-lock-fill text-warning"></i><span>Download Restricted (NDA)</span>
                          </button>
                          <div className="text-center text-secondary mt-1" style={{ fontSize: '0.68rem' }}>Authorized Store Server Workstation Only</div>
                        </div>
                      </div>
                    </div>

                    {/* EXE 2: MEDC.CSM-Cashier-Setup-2.1.1.exe */}
                    <div className="col-md-4">
                      <div className="p-3 rounded bg-black border border-secondary h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="badge bg-warning text-dark fw-bold">CASHIER POS</span>
                            <span className="text-secondary small font-monospace">99.5 MB</span>
                          </div>
                          <h6 className="text-white fw-bold mb-1 font-monospace text-break" style={{ fontSize: '0.88rem' }}>
                            <i className="bi bi-filetype-exe text-warning me-1"></i>MEDC.CSM-Cashier-Setup-2.1.1.exe
                          </h6>
                          <div className="text-white-50 small mb-2">High-Speed POS Counter Client, Hardware Barcode Scanner &amp; ESC/POS Receipt Engine</div>
                          <div className="p-2 rounded bg-dark border border-secondary mb-3 small font-monospace text-secondary" style={{ fontSize: '0.72rem', wordBreak: 'break-all' }}>
                            <div className="text-white-50 fw-bold">SHA-256 Checksum:</div>
                            62323907a8601fc13ac66c3bb3d3162e...
                          </div>
                        </div>
                        <div>
                          <button type="button" className="btn btn-outline-secondary btn-sm w-100 fw-bold d-flex align-items-center justify-content-center gap-1" disabled style={{ cursor: 'not-allowed', opacity: 0.75 }}>
                            <i className="bi bi-lock-fill text-warning"></i><span>Download Restricted (NDA)</span>
                          </button>
                          <div className="text-center text-secondary mt-1" style={{ fontSize: '0.68rem' }}>Dedicated Register Counter Workstation Only</div>
                        </div>
                      </div>
                    </div>

                    {/* EXE 3: MEDC.SASM-Store-Admin-Setup-2.1.1.exe */}
                    <div className="col-md-4">
                      <div className="p-3 rounded bg-black border border-secondary h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="badge bg-success text-white fw-bold">STORE ADMIN &amp; ERP</span>
                            <span className="text-secondary small font-monospace">114.6 MB</span>
                          </div>
                          <h6 className="text-white fw-bold mb-1 font-monospace text-break" style={{ fontSize: '0.88rem' }}>
                            <i className="bi bi-filetype-exe text-success me-1"></i>MEDC.SASM-Store-Admin-Setup-2.1.1.exe
                          </h6>
                          <div className="text-white-50 small mb-2">Pharmacy Operations Console, Batch FIFO Expiry Quarantine &amp; Excel Reporting</div>
                          <div className="p-2 rounded bg-dark border border-secondary mb-3 small font-monospace text-secondary" style={{ fontSize: '0.72rem', wordBreak: 'break-all' }}>
                            <div className="text-white-50 fw-bold">SHA-256 Checksum:</div>
                            bb0edfa8ead317482a2e6c440c0c7856...
                          </div>
                        </div>
                        <div>
                          <button type="button" className="btn btn-outline-secondary btn-sm w-100 fw-bold d-flex align-items-center justify-content-center gap-1" disabled style={{ cursor: 'not-allowed', opacity: 0.75 }}>
                            <i className="bi bi-lock-fill text-warning"></i><span>Download Restricted (NDA)</span>
                          </button>
                          <div className="text-center text-secondary mt-1" style={{ fontSize: '0.68rem' }}>Supervising Pharmacist Workstation Only</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Security policy callout */}
                  <div className="p-2 rounded bg-black border border-secondary small text-white-50 d-flex align-items-start gap-2">
                    <i className="bi bi-info-circle-fill text-warning mt-1"></i>
                    <div>
                      <strong className="text-light">Security &amp; Non-Distribution Policy:</strong> In strict compliance with commercial client turnover agreements and pharmaceutical data security protocols, binary downloads are locked. Installers incorporate custom <strong>NSIS authorization password gates</strong> (<code>installer-password-page.nsh</code>) and are cryptographically verified for physical deployment on licensed store hardware only. Technical architecture, data models, and functional workflows are demonstrated during portfolio technical evaluations.
                    </div>
                  </div>
                </div>

                {/* THE 3 DEDICATED LAN APPLICATIONS BREAKDOWN */}
                <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                  <div>
                    <h5 className="text-info fw-bold mb-0">
                      <i className="bi bi-layers-fill me-2"></i>In-Depth Architecture of the 3 LAN Applications
                    </h5>
                    <span className="text-white-50 small">Distributed Native Executables Operating Across Dedicated Hardware Workstations</span>
                  </div>
                  <span className="badge bg-danger text-white fw-bold"><i className="bi bi-shield-check me-1"></i>3 DEDICATED DESKTOP APPS</span>
                </div>

                <div className="row g-3 mb-4">
                  {/* App 1: MEDC.S Server */}
                  <div className="col-lg-4">
                    <div className="p-3 rounded bg-dark border border-info h-100 d-flex flex-column justify-content-between shadow-sm">
                      <div>
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span className="badge bg-info text-dark fw-bold">APP 1: CENTRAL CONTROLLER</span>
                          <span className="text-secondary small"><code>MEDC.S Server.exe</code></span>
                        </div>
                        <h5 className="text-warning fw-bold mb-2">MEDC.S — Server Desktop Controller</h5>
                        <p className="text-white-50 small mb-3">
                          The core coordinator and database host for the entire retail pharmacy. Engineered to run as an autonomous background daemon with an Electron desktop management GUI and Windows system tray persistence.
                        </p>
                        <ul className="text-light small ps-3 mb-3">
                          <li className="mb-2"><strong>First-Launch Database Selection Dialog:</strong> Automatically verifies existing operational SQLite V1 databases (<code>pos-database.sqlite</code>) and WAL states, offering safe database migration or clean installations.</li>
                          <li className="mb-2"><strong>Pre-Migration Snapshot Backups:</strong> Generates instant, byte-level safety archives before executing additive schema migrations, protecting historic financial records.</li>
                          <li className="mb-2"><strong>Multi-Interface LAN Binding:</strong> Binds to <code>0.0.0.0:3000</code> with auto-detected local static IPv4 resolution for cross-machine communication.</li>
                          <li className="mb-2"><strong>Process Watchdog &amp; Telemetry:</strong> Features real-time HTTP transaction telemetry, crash-recovery daemon restarts, and configurable daily backup scheduling.</li>
                          <li className="mb-2"><strong>Heartbeat &amp; Status APIs:</strong> Continuous health pinging for connected cashier and management client nodes.</li>
                        </ul>
                      </div>
                      <div className="p-2 rounded bg-black border border-secondary text-center small text-white-50">
                        <strong className="text-info">Host Role:</strong> Main Store Computer / Database Server Node
                      </div>
                    </div>
                  </div>

                  {/* App 2: MEDC.CSM Cashier */}
                  <div className="col-lg-4">
                    <div className="p-3 rounded bg-dark border border-warning h-100 d-flex flex-column justify-content-between shadow-sm">
                      <div>
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span className="badge bg-warning text-dark fw-bold">APP 2: CASHIER TERMINAL</span>
                          <span className="text-secondary small"><code>MEDC.CSM Cashier.exe</code></span>
                        </div>
                        <h5 className="text-warning fw-bold mb-2">MEDC.CSM — Cashier Desktop POS</h5>
                        <p className="text-white-50 small mb-3">
                          High-throughput, frictionless point-of-sale interface optimized for fast customer turnaround and continuous retail checkout.
                        </p>
                        <ul className="text-light small ps-3 mb-3">
                          <li className="mb-2"><strong>1-Character Instant OmniSearch:</strong> Instant auto-complete search across generic medicine names, brand names, and barcodes with zero delay.</li>
                          <li className="mb-2"><strong>Dynamic PCS vs. BOX Cart Matrix:</strong> 1-click unit switcher inside cart items that dynamically recalculates pricing and converts box sales to base pieces upon checkout.</li>
                          <li className="mb-2"><strong>Unlisted Item Rapid Ingestion:</strong> <code>+ Add "[keyword]" as New / Cashier Item</code> categorizes items under <code>ADDED IN CASHIER</code> without stalling queues.</li>
                          <li className="mb-2"><strong>Touch Numpad with Backspace (⌫):</strong> Quick cash tender shortcuts, on-screen backspace key, and automated change calculations.</li>
                          <li className="mb-2"><strong>Integrated Quotation Studio:</strong> Multi-format quote generator with custom price adjustments, exporting to DOCX, XLSX via ExcelJS, and vector PDF with clean typography.</li>
                          <li className="mb-2"><strong>Direct Thermal ESC/POS Printing:</strong> Formatted receipts with store header, cashier ID, batch breakdowns, and automatic cash drawer trigger.</li>
                          <li className="mb-2"><strong>Idle Lock Security:</strong> Automatic idle locking timer to secure registers when cashiers step away from the counter.</li>
                        </ul>
                      </div>
                      <div className="p-2 rounded bg-black border border-secondary text-center small text-white-50">
                        <strong className="text-warning">Host Role:</strong> Front Cashier Checkout Counter Terminal
                      </div>
                    </div>
                  </div>

                  {/* App 3: MEDC.SASM Store Admin */}
                  <div className="col-lg-4">
                    <div className="p-3 rounded bg-dark border border-success h-100 d-flex flex-column justify-content-between shadow-sm">
                      <div>
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span className="badge bg-success text-white fw-bold">APP 3: PHARMACY ADMIN</span>
                          <span className="text-secondary small"><code>MEDC.SASM Store Admin.exe</code></span>
                        </div>
                        <h5 className="text-warning fw-bold mb-2">MEDC.SASM — Store Admin &amp; ERP</h5>
                        <p className="text-white-50 small mb-3">
                          Comprehensive back-office management console for pharmacy owners, supervising pharmacists, and inventory custodians.
                        </p>
                        <ul className="text-light small ps-3 mb-3">
                          <li className="mb-2"><strong>Batch-Level FIFO Expiry Management:</strong> Tracks expiry dates per batch with color-coded warning badges and direct <strong>1-Click "Dispose Expired"</strong> action.</li>
                          <li className="mb-2"><strong>Packaging &amp; Pricing Governance:</strong> Enforces selling price per box validation, pieces-per-box configuration, and minimum stock safety thresholds.</li>
                          <li className="mb-2"><strong>Product Lifecycle &amp; Reactivation:</strong> Filter by <code>ACTIVE</code>, <code>INACTIVE</code>, or <code>ALL</code> with instant 1-click product reactivation.</li>
                          <li className="mb-2"><strong>Dual-Scroll Wide Table Navigation:</strong> Synchronized top and bottom horizontal scrollbars for seamless browsing of extensive inventory tables on wide monitors.</li>
                          <li className="mb-2"><strong>Full Supply Chain Ingestion:</strong> Supplier Purchase Receiving (PO), Physical Stock Audits, Stock Adjustments, and Supplier Returns.</li>
                          <li className="mb-2"><strong>Executive Excel &amp; Financial Analytics:</strong> Advanced <code>.xlsx</code> workbook exports with capital valuation, potential profit margins, and shift reconciliations.</li>
                        </ul>
                      </div>
                      <div className="p-2 rounded bg-black border border-secondary text-center small text-white-50">
                        <strong className="text-success">Host Role:</strong> Pharmacy Manager Station / Pharmacist Admin Terminal
                      </div>
                    </div>
                  </div>
                </div>

                {/* CORE PHARMACEUTICAL BUSINESS LOGIC & ENGINES */}
                <div className="mb-4">
                  <h5 className="text-info fw-bold mb-3"><i className="bi bi-gear-fill me-2"></i>Mission-Critical Pharmaceutical Business Logic &amp; Data Pipeline</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2"><i className="bi bi-box-seam me-2"></i>1. Dual-Unit Conversion Matrix (PCS ↔ BOX)</h6>
                        <p className="text-white-50 small mb-2">
                          Pharmacy products are purchased in bulk boxes but sold in either full boxes or individual blister pieces. MEDC implements an intelligent conversion matrix:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Box Price Governance:</strong> System validates that Selling Price per Box is strictly configured whenever box packaging is enabled.</div>
                          <div>• <strong>Cart Switching:</strong> Cashiers can switch selling units between <code>PCS</code> and <code>BOX</code> on the fly without re-scanning.</div>
                          <div>• <strong>Atomic Base Deduction:</strong> During checkout, box sales are converted atomically to base piece quantities, ensuring physical inventory counts remain 100% accurate.</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2"><i className="bi bi-calendar2-x me-2"></i>2. Batch-Level FIFO Expiry Quarantine</h6>
                        <p className="text-white-50 small mb-2">
                          Pharmaceutical regulations require rigorous expiry management. MEDC enforces First-In, First-Out (FIFO) stock deductions while maintaining granular batch visibility:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Real-time Expiry Status:</strong> Automatically flags batches as <code>VALID</code>, <code>EXPIRING_SOON</code>, or <code>EXPIRED</code>.</div>
                          <div>• <strong>Quarantine Protection:</strong> Expired batches are automatically locked and prevented from being dispensed at cashier counters.</div>
                          <div>• <strong>1-Click Quick Dispose:</strong> Pharmacists can dispose of expired stocks directly from the batch modal, creating an audited shrinkage log and resolving alert counters.</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2"><i className="bi bi-file-earmark-spreadsheet me-2"></i>3. Quotation Studio &amp; Multi-Format Export</h6>
                        <p className="text-white-50 small mb-2">
                          Medical supply distributors require frequent formal pricing quotations for clinics and wholesale buyers:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>In-Line Price Overrides:</strong> Cashiers can customize negotiated prices and line-item quantities dynamically.</div>
                          <div>• <strong>Unlisted Line Items:</strong> Ability to quote custom non-inventory supplies and equipment directly.</div>
                          <div>• <strong>Triple-Format Exports:</strong> Generates Word (.docx), Vector PDF with clean typography, and formatted Excel (.xlsx via ExcelJS) with automated column widths and formulas.</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2"><i className="bi bi-cash-coin me-2"></i>4. Double-Entry Shift Balancing &amp; Auditing</h6>
                        <p className="text-white-50 small mb-2">
                          Guarantees total cashier accountability and cash drawer integrity across morning and afternoon shifts:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Cashier Shift Life Cycle:</strong> Open Shift starting cash, mid-shift cash-ins/cash-outs, and End-of-Shift drawer count.</div>
                          <div>• <strong>Overage / Shortage Calculation:</strong> Immediate comparison between expected register drawer cash and physical cash counts.</div>
                          <div>• <strong>Audit Trails:</strong> Automated security logging for every price edit, stock adjustment, voided sale, and user permission event.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* NETWORK TOPOLOGY DIAGRAM */}
                <div className="p-3 mb-4 rounded bg-dark border border-info">
                  <h6 className="text-info fw-bold mb-2"><i className="bi bi-diagram-3-fill me-2"></i>On-Premise LAN Network Topology</h6>
                  <div className="p-3 rounded bg-black border border-secondary text-center">
                    <pre className="text-info small mb-0 font-monospace" style={{ lineHeight: 1.4, overflowX: 'auto', textAlign: 'left', display: 'inline-block' }}>
                      {`+---------------------------------------------------------------------------------------------------+
|                            MEDC PHARMACY ON-PREMISE LOCAL AREA NETWORK                            |
|                               (Isolated Gigabit Switch / Store Router)                            |
+---------------------------------------------------------------------------------------------------+
                                                  |
                         +------------------------+------------------------+
                         |                                                 |
                         v                                                 v
  +--------------------------------------------+    +--------------------------------------------+
  |        CENTRAL SERVER WORKSTATION          |    |          CASHIER TERMINAL (POS)            |
  |  Host: Dedicated Server Computer           |    |  Host: Front Checkout Workstation          |
  |  App:  MEDC.S Server.exe (v2.1.1)          |    |  App:  MEDC.CSM Cashier.exe (v2.1.1)       |
  |  Core: Node.js Express REST (0.0.0.0:3000) |    |  Core: React 18 SPA + Electron IPC         |
  |  DB:   SQLite WAL (Write-Ahead Logging)    |    |  IO:   Direct ESC/POS Thermal Receipt (80mm)|
  |  Task: Auto Backup & Migration Engine      |    |        USB Barcode Scanner & Cash Drawer   |
  +--------------------------------------------+    +--------------------------------------------+
                         |
                         v
  +--------------------------------------------+
  |         STORE ADMIN & PHARMACY STATION     |
  |  Host: Pharmacist Office Computer          |
  |  App:  MEDC.SASM Store Admin.exe (v2.1.1)  |
  |  Core: Inventory, Receiving & Expiry Mgmt  |
  |  Task: FIFO Disposals, Excel Export, Audit |
  +--------------------------------------------+`}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* SYNC IN FULL ARCHITECTURAL SPECIFICATION */}
            {activeModal === 'syncin' && (
              <div>
                <ProjectGallery id="syncinCarousel" images={syncinImages} />

                {/* Active Institutional Production Deployment Callout */}
                <div className="p-3 mb-4 rounded bg-dark border border-success shadow-sm">
                  <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <span className="badge bg-success text-white fw-bold">
                          <i className="bi bi-patch-check-fill me-1"></i>ACTIVE PRODUCTION DEPLOYMENT
                        </span>
                        <span className="badge bg-danger text-white fw-bold">UNIVERSITY OF THE ASSUMPTION</span>
                        <span className="badge bg-dark border border-secondary text-secondary">Department of Information Technology</span>
                      </div>
                      <h5 className="text-success fw-bold mb-1">Live Campus Operations &amp; Institutional Event Management</h5>
                      <p className="small text-white-50 mb-0">
                        Sync In is an actively deployed production attendance platform officially utilized by the <strong>Department of Information Technology (IT Department)</strong> and deployed across institutional university events, departmental seminars, and faculty sessions at the <strong>University of the Assumption (UA)</strong>.
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-md-end d-flex flex-column gap-2">
                      <a
                        href="https://syncin.ua-cit.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-success fw-bold btn-sm d-inline-flex align-items-center justify-content-center gap-1.5"
                      >
                        <i className="bi bi-box-arrow-up-right"></i>
                        <span>Launch Web App ↗</span>
                      </a>
                      <a
                        href="https://drive.google.com/drive/u/0/folders/1lhS19P6QrQW9lFaqE8Ct1OL_rPzquQJ4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-warning btn-sm d-inline-flex align-items-center justify-content-center gap-1.5"
                      >
                        <i className="bi bi-download"></i>
                        <span>Download .EXE &amp; .APK ↗</span>
                      </a>
                      <span className="badge bg-black border border-success text-success p-1 font-monospace" style={{ fontSize: '0.75rem' }}>
                        <i className="bi bi-geo-alt-fill me-1"></i>Campus Deployed &bull; Multi-Event Kiosk
                      </span>
                    </div>
                  </div>
                </div>

                {/* Physical Production Storefront & Identity Banner */}
                <div className="mb-4 text-center">
                  <div
                    className="position-relative overflow-hidden rounded-3 border border-warning shadow d-inline-block w-100"
                    style={{ maxWidth: '820px', backgroundColor: '#050b14' }}
                  >
                    <div className="p-4 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-4">
                      <img
                        src={syncinLogo}
                        className="img-fluid rounded"
                        style={{ maxHeight: '170px', objectFit: 'contain', filter: 'drop-shadow(0 0 20px rgba(244, 201, 0, 0.35))' }}
                        alt="Sync In Smart Attendance Ecosystem"
                      />
                      <div className="text-start">
                        <span className="badge bg-warning text-dark fw-bold mb-2">INSTITUTIONAL PRODUCTION PLATFORM (UA)</span>
                        <h4 className="text-white fw-bold mb-1">Sync In Platform Ecosystem</h4>
                        <div className="text-warning small fw-bold mb-2">
                          <i className="bi bi-diagram-3 me-1"></i>Cross-Platform Smart Attendance &amp; Event Session Management Suite
                        </div>
                        <p className="text-white-50 small mb-0">
                          Automated, paperless attendance ecosystem bridging dynamic QR code projection on local desktop clients with instant smartphone camera validation, Google Single Sign-On (SSO), and live cloud audit reconciliation across UA events.
                        </p>
                      </div>
                    </div>
                    <div className="p-2 text-center bg-dark border-top border-secondary">
                      <span className="text-warning small fw-bold">
                        <i className="bi bi-shield-check me-1"></i>Active at University of the Assumption: IT Department Sessions &bull; Campus Seminars &bull; Academic Assemblies
                      </span>
                    </div>
                  </div>
                </div>

                {/* Engineering Ownership Breakdown */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning">
                  <h5 className="text-warning fw-bold mb-2">
                    <i className="bi bi-person-badge-fill me-2"></i>Engineering Ownership &amp; System Responsibilities
                  </h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-black border border-primary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="badge bg-primary text-white fw-bold">PRIMARY LEAD DEVELOPER</span>
                          <span className="badge bg-secondary">Mobile &amp; Desktop/LAN Apps</span>
                        </div>
                        <h6 className="text-white fw-bold mb-2">Lead Client-Side Architecture</h6>
                        <ul className="text-white-50 small mb-0 ps-3">
                          <li><strong>Mobile App (React Native &amp; Expo):</strong> Full end-to-end development of Faculty and Admin mobile interfaces, real-time camera QR scanner with deep linking, Google SSO, SecureStore authentication tokens, and on-device PDF report exports.</li>
                          <li className="mt-2"><strong>Desktop / LAN Suite (Electron &amp; React):</strong> Complete engineering of the admin desktop kiosk app, native hardware-encrypted credential management (`safeStorage`), dynamic attendance QR code display generation, and NSIS Windows installer distribution.</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-black border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="badge bg-dark border border-secondary text-white fw-bold">CONTRIBUTING DEVELOPER</span>
                          <span className="badge bg-secondary">Backend API &amp; Web Dashboard</span>
                        </div>
                        <h6 className="text-white fw-bold mb-2">Collaborative Full-Stack Integration</h6>
                        <ul className="text-white-50 small mb-0 ps-3">
                          <li><strong>Backend API (Django REST Framework):</strong> Collaborated on API design, request serialization, JWT token verification flows, database models for attendance sessions, and endpoints consumed by client devices.</li>
                          <li className="mt-2"><strong>Web Administration Portal:</strong> Contributed to the administrative React web dashboard for cross-device consistency, data verification, and cloud reporting parity.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Core System Architecture Modules */}
                <div className="mb-4">
                  <h5 className="text-warning fw-bold mb-3">
                    <i className="bi bi-layers-fill me-2"></i>3 Specialized Platform Modules
                  </h5>
                  <div className="row g-3">
                    {/* Module 1: Mobile */}
                    <div className="col-lg-4">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-phone-fill text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">1. Mobile Client (Lead Dev)</h6>
                        </div>
                        <span className="badge bg-primary text-white mb-2">React Native • Expo • TypeScript</span>
                        <p className="text-white-50 small mb-2">
                          Engineered for instant, contactless attendance logging across academic faculties and administrative events:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Camera QR Scanner:</strong> Sub-second barcode capture utilizing <code>expo-camera</code> and deep link routing (<code>scan/[token]</code>).</li>
                          <li><strong>Google SSO &amp; Auth:</strong> Enterprise OAuth sign-in with secure credential caching via <code>expo-secure-store</code>.</li>
                          <li><strong>Dual-Role Navigation:</strong> Dedicated views for Faculty (scan, history, profile) and Admin (session creation, scan metrics).</li>
                          <li><strong>On-Device PDF Export:</strong> Instant document generation and sharing using <code>expo-print</code> and <code>expo-sharing</code>.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Module 2: Desktop */}
                    <div className="col-lg-4">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-display-fill text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">2. Desktop LAN Kiosk (Lead Dev)</h6>
                        </div>
                        <span className="badge bg-info text-dark mb-2">Electron • React 19 • SafeStorage</span>
                        <p className="text-white-50 small mb-2">
                          Admin-only on-premise attendance kiosk designed for classroom monitors and event organizers:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>OS-Level Token Security:</strong> Uses Electron's native <code>safeStorage</code> for hardware-encrypted admin authentication tokens.</li>
                          <li><strong>Dynamic Interval QR Projection:</strong> Real-time projection displaying short-lived QR codes with countdown timers for rapid mobile check-ins.</li>
                          <li><strong>Session Governance:</strong> Start, pause, lock, and close attendance sessions with live headcounts.</li>
                          <li><strong>Windows NSIS Packaging:</strong> Standalone installer compiled with <code>electron-builder</code> for zero-dependency deployment.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Module 3: Backend & Web */}
                    <div className="col-lg-4">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-cloud-check-fill text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">3. Backend &amp; Web (Contributor)</h6>
                        </div>
                        <span className="badge bg-secondary mb-2">Django REST • Python • PostgreSQL</span>
                        <p className="text-white-50 small mb-2">
                          Centralized data synchronization and institutional management backbone:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>RESTful API Pipeline:</strong> Python &amp; Django REST Framework managing session tokens, user profiles, and timestamps.</li>
                          <li><strong>DSA Cryptographic Signing:</strong> Digital Signature Algorithm signing canonical payloads with private keys for tamper detection.</li>
                          <li><strong>Web Admin Dashboard:</strong> React 19 interface enabling institutional administrators to review attendance analytics.</li>
                          <li><strong>API Contract Alignment:</strong> Co-designed endpoints ensuring consistent data payloads across mobile and desktop.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cryptographic Integrity & Anti-Tamper Security Architecture */}
                <div className="p-3 mb-4 rounded bg-dark border border-info shadow-sm">
                  <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                    <span className="badge bg-info text-dark fw-bold">
                      <i className="bi bi-shield-lock-fill me-1"></i>CRYPTOGRAPHIC DEFENSE &amp; ZERO-TAMPER ENGINE
                    </span>
                    <span className="badge bg-warning text-dark fw-bold">DSA SHA-256 DIGITAL SIGNATURES</span>
                    <span className="badge bg-danger text-white fw-bold">DYNAMIC INTERVAL QR (ANTI-PROXY)</span>
                  </div>
                  <h5 className="text-info fw-bold mb-2">How Sync In Prevents Replay Attacks &amp; Database Tampering</h5>
                  <p className="text-white-50 small mb-3">
                    Institutional attendance integrity requires eliminating both live scanning fraud (students forwarding screenshots of QR codes to absent peers) and retrospective database tampering (unauthorized alterations to attendance records or timestamps).
                  </p>

                  <div className="row g-3">
                    {/* Security Pillar 1 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-black border border-warning h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-arrow-repeat text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">1. Server-Enforced Dynamic Interval QR Rotation</h6>
                        </div>
                        <p className="text-white-50 small mb-2">
                          <strong>The Anti-Proxy Defense:</strong> Rather than using static session QR codes that can be photographed and forwarded across Messenger or Viber, Sync In implements server-enforced rolling QR tokens.
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Rolling Expiry Windows:</strong> Session QR codes automatically rotate after a strictly configured server interval (e.g., 15–30 seconds) governed by <code>rotate_session_qr_if_expired</code>.</li>
                          <li><strong>Instant Invalidation:</strong> Once a countdown window elapses, the expired token is permanently invalidated. Scanning a shared screenshot triggers <code>"QR token has expired. Please scan the latest QR code."</code></li>
                          <li><strong>Physical Presence Guarantee:</strong> Narrows scan opportunities exclusively to physically present attendees viewing the live projected desktop client.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Security Pillar 2 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-black border border-info h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-key-fill text-info fs-5"></i>
                          <h6 className="text-info fw-bold mb-0">2. Asymmetric DSA (SHA-256) Digital Signatures</h6>
                        </div>
                        <p className="text-white-50 small mb-2">
                          <strong>The Anti-Tamper Cryptographic Seal:</strong> The backend implements the Digital Signature Algorithm (DSA) via Python's <code>cryptography</code> hazmat primitives to seal every record.
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Canonical Payload Construction:</strong> Every valid scan compiles canonical metadata (<code>user_id</code>, <code>email</code>, <code>session_id</code>, <code>attendance_type</code>, <code>timestamp</code>) signed with the server's private key.</li>
                          <li><strong>Isolated Private Key:</strong> The signing key (<code>DSA_PRIVATE_KEY</code>) resides exclusively on the backend server and never leaves the server boundary.</li>
                          <li><strong>Public-Key Verification:</strong> Anyone auditing records can verify integrity via <code>verify_payload_signature()</code> with the public key. Any database tampering or log manipulation immediately breaks the mathematical signature.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Topology Diagram */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning">
                  <h6 className="text-warning fw-bold mb-2">
                    <i className="bi bi-diagram-3-fill me-2"></i>Multi-Platform System Topology
                  </h6>
                  <div className="p-3 rounded bg-black border border-secondary text-center">
                    <pre className="text-warning small mb-0 font-monospace" style={{ lineHeight: 1.4, overflowX: 'auto', textAlign: 'left', display: 'inline-block' }}>
                      {`+---------------------------------------------------------------------------------------------------+
|                        SYNC IN CROSS-PLATFORM ATTENDANCE SYSTEM TOPOLOGY                          |
+---------------------------------------------------------------------------------------------------+
                                                   |
         +-----------------------------------------+-----------------------------------------+
         |                                                                                   |
         v                                                                                   v
+--------------------------------------------------+               +--------------------------------------------------+
|           MOBILE CLIENT (LEAD DEV)               |               |         DESKTOP / LAN KIOSK (LEAD DEV)           |
|  Stack: React Native, Expo, TypeScript           |               |  Stack: Electron, React 19, Vite, SafeStorage    |
|  Roles: Faculty & Administrator Mobile Suite     |               |  Role:  Dedicated Administrative Workstation     |
|                                                  |               |                                                  |
|  [ Features ]                                    |               |  [ Features ]                                    |
|  • Contactless QR Scanner (expo-camera)          |               |  • Dynamic Interval QR Code Projection (Rolling)|
|  • Deep Linking (scan/[token])                   |  Scans Rolling|  • Hardware-Level Encryption (safeStorage)        |
|  • Google OAuth SSO & SecureStore Tokens         |  Token (15-30s|  • Real-Time Active Session Monitor & Lock       |
|  • Local PDF Attendance Report & Sharing         | ------------> |  • Anti-Proxy Countdown Window & LAN Session     |
+--------------------------------------------------+               +--------------------------------------------------+
         |                                                                                   |
         | Authenticated REST API Calls                                                      | Administrative API Actions
         +-----------------------------------------+-----------------------------------------+
                                                   |
                                                   v
                         +---------------------------------------------------+
                         |           BACKEND & CLOUD API (CONTRIBUTOR)       |
                         |  Stack: Django REST Framework, Python 3           |
                         |                                                   |
                         |  • Asymmetric DSA (SHA-256) Digital Signatures    |
                         |  • Server-Enforced Rolling QR Interval Rotation   |
                         |  • Tamper Detection & Public-Key Verification     |
                         |  • Relational PostgreSQL / SQLite Storage         |
                         |  • Institutional Department & User Governance     |
                         +---------------------------------------------------+
                                                   |
                                                   v
                         +---------------------------------------------------+
                         |         WEB ADMINISTRATION (CONTRIBUTOR)          |
                         |  Stack: React 19, Vite, Tailwind CSS              |
                         |  Role:  Institution-Wide Analytics & Audit Logs   |
                         +---------------------------------------------------+`}
                    </pre>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="p-3 rounded bg-dark border border-secondary">
                  <h6 className="text-warning fw-bold mb-2">
                    <i className="bi bi-gear-wide-connected me-2"></i>Full Technical Stack Specifications
                  </h6>
                  <div className="row g-2 small">
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Mobile Framework:</strong> React Native 0.86, Expo SDK 57, Expo Router, TypeScript</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Desktop Runtime:</strong> Electron 39, React 19, Vite, Electron Builder (NSIS)</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Cryptographic Engine:</strong> DSA (Digital Signature Algorithm with SHA-256), Python Hazmat Cryptography</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Anti-Proxy Security:</strong> Server-Enforced Dynamic Interval QR Rotation (Anti-Screenshot/Anti-Replay)</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Backend Architecture:</strong> Python, Django REST Framework, ASGI/WSGI Core</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Database:</strong> PostgreSQL / SQLite Relational Audit Trail</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Authentication:</strong> Google OAuth 2.0 SSO, JWT Bearer, Expo SecureStore, Electron SafeStorage</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Document Engine:</strong> Expo Print (HTML to PDF), Native OS File Sharing</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* UA MESH CAMPUS NETWORK DEVICE AUTHORIZATION PORTAL */}
            {activeModal === 'uamesh' && (
              <div>
                <ProjectGallery id="uameshCarousel" images={uameshImages} />

                {/* Active Institutional Production Deployment Callout */}
                <div className="p-3 mb-4 rounded bg-dark border border-success shadow-sm">
                  <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <span className="badge bg-success text-white fw-bold">
                          <i className="bi bi-patch-check-fill me-1"></i>ACTIVE PRODUCTION DEPLOYMENT
                        </span>
                        <span className="badge bg-danger text-white fw-bold">UNIVERSITY OF THE ASSUMPTION</span>
                        <span className="badge bg-dark border border-secondary text-secondary">OMISS (Office of the MIS &amp; Services)</span>
                      </div>
                      <h5 className="text-success fw-bold mb-1">Live Campus Wi-Fi Authorization &amp; pfSense Captive Portal Management</h5>
                      <p className="small text-white-50 mb-0">
                        UA Mesh is the official campus network device authorization and captive portal access management portal engineered for the <strong>University of the Assumption (OMISS)</strong>. Automating physical Wi-Fi MAC extraction, institutional ID validation via multimodal Google Gemini Vision AI, and 1-click pfSense firewall synchronization for campus-wide network compliance.
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-md-end d-flex flex-column gap-2">
                      <a
                        href="https://uamesh.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center justify-content-center gap-2 px-3 py-2 text-nowrap shadow"
                      >
                        <i className="bi bi-shield-lock-fill"></i>
                        <span>Launch Live Portal ↗</span>
                      </a>
                      <span className="badge bg-black border border-success text-success p-2 font-monospace">
                        <i className="bi bi-broadcast me-1"></i>Live on Vercel &amp; Render Cloud
                      </span>
                    </div>
                  </div>

                  {/* Evaluator Preset Accounts Callout */}
                  <div className="mt-3 p-2.5 rounded bg-black border border-secondary small">
                    <div className="d-flex align-items-center gap-2 mb-1 text-warning fw-bold">
                      <i className="bi bi-key-fill"></i>
                      <span>Preset Evaluator Demonstration Credentials (Ready for Instant Login):</span>
                    </div>
                    <div className="row g-2 text-white-50 font-monospace" style={{ fontSize: '0.82rem' }}>
                      <div className="col-md-6">
                        <div className="p-2 rounded bg-dark border border-secondary">
                          <span className="badge bg-danger text-white me-2">ROLE: ROOT SUPERADMIN</span>
                          <div><strong>Username / Email:</strong> <span className="text-warning">root@ua.edu.ph</span></div>
                          <div><strong>Password:</strong> <span className="text-warning">Admin12345!</span></div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-2 rounded bg-dark border border-secondary">
                          <span className="badge bg-primary text-white me-2">ROLE: STUDENT / FACULTY SSO</span>
                          <div><strong>Auth Provider:</strong> <span className="text-warning">Google Workspace OAuth 2.0</span></div>
                          <div><strong>Restricted Domain:</strong> <span className="text-warning">@ua.edu.ph Institutional Emails</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex gap-3 mt-2 flex-wrap text-white-50 small">
                      <div>
                        <strong>Frontend:</strong> <a href="https://uamesh.vercel.app" target="_blank" rel="noreferrer" className="text-warning">uamesh.vercel.app</a>
                      </div>
                      <div>
                        <strong>Backend API:</strong> <a href="https://uamesh-backend.onrender.com" target="_blank" rel="noreferrer" className="text-warning">uamesh-backend.onrender.com</a>
                      </div>
                      <div>
                        <strong>Frontend Repo:</strong> <a href="https://github.com/JoshuaParungao/uamesh" target="_blank" rel="noreferrer" className="text-warning">github.com/JoshuaParungao/uamesh</a>
                      </div>
                      <div>
                        <strong>Backend Repo:</strong> <a href="https://github.com/JoshuaParungao/uamesh-backend" target="_blank" rel="noreferrer" className="text-warning">github.com/JoshuaParungao/uamesh-backend</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Physical Storefront & Identity Banner */}
                <div className="mb-4 text-center">
                  <div
                    className="position-relative overflow-hidden rounded-3 border border-warning shadow d-inline-block w-100"
                    style={{ maxWidth: '820px', backgroundColor: '#050b14' }}
                  >
                    <div className="p-4 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-4">
                      <img
                        src={uameshLogo}
                        className="img-fluid rounded"
                        style={{ maxHeight: '160px', objectFit: 'contain', filter: 'drop-shadow(0 0 20px rgba(244, 201, 0, 0.35))' }}
                        alt="UA Mesh Campus Network Portal"
                      />
                      <div className="text-start">
                        <span className="badge bg-warning text-dark fw-bold mb-2">INSTITUTIONAL PRODUCTION PLATFORM (UA OMISS)</span>
                        <h4 className="text-white fw-bold mb-1">UA Mesh Platform Ecosystem</h4>
                        <div className="text-warning small fw-bold mb-2">
                          <i className="bi bi-shield-check me-1"></i>Campus Network Device Authorization &amp; Multimodal AI Vision MAC Validator
                        </div>
                        <p className="text-white-50 small mb-0">
                          Production captive portal access control platform engineered for the University of the Assumption. Eliminates user typographical errors with Google Gemini Vision AI, enforces RFC 7042 randomized MAC compliance, manages academic semester cycles, and accelerates network firewall authorization.
                        </p>
                      </div>
                    </div>
                    <div className="p-2 text-center bg-dark border-top border-secondary">
                      <span className="text-warning small fw-bold">
                        <i className="bi bi-router-fill me-1"></i>Active at University of the Assumption: Campus Wi-Fi Authorization &bull; Captive Portal Gateways &bull; pfSense Network Firewall Integration
                      </span>
                    </div>
                  </div>
                </div>

                {/* Engineering Ownership Breakdown */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning">
                  <h5 className="text-warning fw-bold mb-2">
                    <i className="bi bi-person-badge-fill me-2"></i>Engineering Ownership &amp; System Responsibilities
                  </h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-black border border-primary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="badge bg-primary text-white fw-bold">PRIMARY LEAD ARCHITECT &amp; DEVELOPER</span>
                          <span className="badge bg-secondary">Full-Stack Cloud &amp; AI Integration</span>
                        </div>
                        <h6 className="text-white fw-bold mb-2">Full-Stack Architecture &amp; AI Pipeline</h6>
                        <ul className="text-white-50 small mb-0 ps-3">
                          <li><strong>Multimodal AI Vision Pipeline:</strong> Engineered automated screenshot OCR with Google Gemini 2.5 Flash / 2.0 Flash to extract physical Wi-Fi MAC addresses and student/employee ID credentials with zero manual input.</li>
                          <li className="mt-2"><strong>Client-Side Modernization (React 19 &amp; Vite):</strong> Designed high-density, responsive portals with Tailwind CSS, Lucide icons, locked-field form controls, and live device telemetry.</li>
                          <li className="mt-2"><strong>Backend API &amp; Transact SQL (Express 5 &amp; Prisma):</strong> Built RESTful backend handling device quotas, semester archives, Scrypt authentication, and audit trails.</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-black border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="badge bg-dark border border-secondary text-white fw-bold">NETWORK &amp; SECURITY SPECIALIST</span>
                          <span className="badge bg-secondary">Firewall Integration &amp; Cloud DevOps</span>
                        </div>
                        <h6 className="text-white fw-bold mb-2">Network Protocol Alignment &amp; Cloud DevOps</h6>
                        <ul className="text-white-50 small mb-0 ps-3">
                          <li><strong>RFC 7042 Randomized MAC Guard:</strong> Implemented bitwise algorithmic validation on the 2nd least significant bit of the initial byte to flag private/randomized MACs and enforce physical device addresses.</li>
                          <li className="mt-2"><strong>pfSense Captive Portal Integration:</strong> Designed a single-click "Copy All" multi-MAC clipboard export module formatted specifically for direct captive portal firewall whitelist ingestion.</li>
                          <li className="mt-2"><strong>Cloud Edge Infrastructure:</strong> Orchestrated Vercel global edge deployment with reverse proxying and Render production services with managed PostgreSQL.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* The Campus Problem Statement & OMISS Challenges */}
                <div className="mb-4">
                  <h5 className="text-warning fw-bold mb-3">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>Institutional Problem Statement &amp; OMISS Network Bottlenecks
                  </h5>
                  <div className="row g-3">
                    <div className="col-md-3">
                      <div className="p-3 rounded bg-dark border border-danger h-100">
                        <div className="text-danger fw-bold mb-1">
                          <i className="bi bi-x-octagon-fill me-1"></i>Typographical Errors
                        </div>
                        <p className="text-white-50 small mb-0">
                          Students manually entering 12-digit hexadecimal MAC addresses caused high failure rates and congested the OMISS IT help desk with manual correction requests.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="p-3 rounded bg-dark border border-warning h-100">
                        <div className="text-warning fw-bold mb-1">
                          <i className="bi bi-shuffle me-1"></i>Randomized MAC Chaos
                        </div>
                        <p className="text-white-50 small mb-0">
                          Modern iOS/Android "Private Wi-Fi Address" features periodically rotate MACs, breaking captive portal authorizations and causing constant Wi-Fi disconnects.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="p-3 rounded bg-dark border border-info h-100">
                        <div className="text-info fw-bold mb-1">
                          <i className="bi bi-hdd-network-fill me-1"></i>Bandwidth Congestion
                        </div>
                        <p className="text-white-50 small mb-0">
                          Lack of strict semester limits allowed individual students to register multiple devices, severely draining university bandwidth allocations.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="text-secondary text-white fw-bold mb-1">
                          <i className="bi bi-clock-history me-1"></i>Manual Firewall Input
                        </div>
                        <p className="text-white-50 small mb-0">
                          IT network administrators spent hours transcribing approved device addresses one by one into the pfSense captive portal firewall rules.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5 Specialized Platform Architecture Modules */}
                <div className="mb-4">
                  <h5 className="text-warning fw-bold mb-3">
                    <i className="bi bi-layers-fill me-2"></i>5 Specialized Platform Modules &amp; Engineering Innovations
                  </h5>
                  <div className="row g-3">
                    {/* Module 1: AI Vision */}
                    <div className="col-lg-4">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-eye-fill text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">1. Multimodal Gemini Vision AI</h6>
                        </div>
                        <span className="badge bg-warning text-dark mb-2">Google Gemini 2.5 Flash • Multimodal OCR</span>
                        <p className="text-white-50 small mb-2">
                          Automated OCR engine eliminating human typographical errors during device registration:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Hardware MAC Extraction:</strong> Scans device Wi-Fi status screenshots (iOS/Android/Windows/macOS) and extracts the 12-digit hex MAC address with 100% accuracy.</li>
                          <li><strong>Institutional ID Verification:</strong> Validates uploaded student or employee ID cards to confirm active university affiliation.</li>
                          <li><strong>Input Field Lockdown:</strong> Locks the MAC input field upon extraction to prevent manual typing, spoofing, or tampering by end users.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Module 2: RFC 7042 Randomized MAC Guard */}
                    <div className="col-lg-4">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-shield-fill-check text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">2. RFC 7042 MAC Guard</h6>
                        </div>
                        <span className="badge bg-info text-dark mb-2">IEEE 802 / RFC 7042 • Bitwise Logic</span>
                        <p className="text-white-50 small mb-2">
                          Hardware compliance engine detecting virtual and randomized mobile addresses:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Universal/Local Bit Inspection:</strong> Inspects the 2nd least significant bit (U/L bit) of the first octet in the MAC address.</li>
                          <li><strong>Pattern Detection:</strong> Identifies addresses where the second character is <code>2</code>, <code>6</code>, <code>A</code>, or <code>E</code> (e.g. <code>x2:xx:xx...</code>).</li>
                          <li><strong>Guidance Workflow:</strong> Rejects randomized MACs and provides step-by-step visual instructions to toggle &quot;Use Device MAC&quot; in phone settings.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Module 3: Semester & Replacement Governance */}
                    <div className="col-lg-4">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-calendar-check-fill text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">3. Semester &amp; Replacement Limits</h6>
                        </div>
                        <span className="badge bg-primary text-white mb-2">Quota Control • Audit Trail</span>
                        <p className="text-white-50 small mb-2">
                          Academic cycle enforcement preventing network resource hoarding:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Semester Registration Windows:</strong> System-wide semester activation/closure controls; automatically archives past semester registrations.</li>
                          <li><strong>Enforced Quotas:</strong> Strict 1-device active quota for students, and up to 2 devices for teaching faculty members.</li>
                          <li><strong>One-Time Replacement Policy:</strong> Enforces exactly ONE device replacement per student per semester, requiring mandatory reason logging and compliance confirmation. Subsequent attempts are blocked by database integrity rules.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Module 4: Admin Portal & pfSense Integration */}
                    <div className="col-lg-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-speedometer2 text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">4. Admin Console &amp; pfSense Firewall Sync</h6>
                        </div>
                        <span className="badge bg-success text-white mb-2">Edge-to-Edge Portal • 1-Click Clipboard Sync</span>
                        <p className="text-white-50 small mb-2">
                          High-efficiency administrative workspace designed for OMISS network engineers:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Responsive Edge-to-Edge Tables:</strong> Full-width responsive table layouts with instant multi-column search, department filters, and status badges (<code>PENDING</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>REPLACED</code>, <code>REVOKED</code>).</li>
                          <li><strong>Single-Click pfSense Export:</strong> &quot;Copy All&quot; action generates batch MAC listings formatted specifically for pfSense captive portal allowed MAC whitelist input.</li>
                          <li><strong>Side-by-Side Review Modal:</strong> Simultaneously inspects extracted MAC, verification confidence, screenshot proof, and student ID for instant authorization.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Module 5: Security & Cloud DevOps */}
                    <div className="col-lg-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-cloud-arrow-up-fill text-warning fs-5"></i>
                          <h6 className="text-warning fw-bold mb-0">5. Enterprise Security &amp; Cloud DevOps</h6>
                        </div>
                        <span className="badge bg-danger text-white mb-2">OAuth 2.0 • Scrypt • Vercel • Render</span>
                        <p className="text-white-50 small mb-2">
                          Defense-in-depth architecture engineered for institutional resilience:
                        </p>
                        <ul className="text-light small ps-3 mb-0">
                          <li><strong>Institutional Google SSO:</strong> Restricts user authentication exclusively to <code>@ua.edu.ph</code> Google Workspace accounts.</li>
                          <li><strong>5-Tier RBAC &amp; Scrypt Auth:</strong> Student, Teaching Employee, Non-Teaching Employee, Admin, NetworkAdmin, and SuperAdmin roles with Scrypt hashing for root passwords.</li>
                          <li><strong>Cloud Infrastructure:</strong> Vercel Global Edge CDN frontend with zero-latency reverse proxying (<code>/api/*</code>), paired with Render Node.js Express 5 backend and managed PostgreSQL.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technical Stack Matrix */}
                <div className="p-3 rounded bg-dark border border-secondary mb-3">
                  <h6 className="text-warning fw-bold mb-2">Complete Technical Specifications Matrix:</h6>
                  <div className="row g-2 small">
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Frontend Core:</strong> React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Axios</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Backend API:</strong> Node.js, Express 5, RESTful Architecture, Scrypt Crypto</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">AI &amp; Computer Vision:</strong> Google Gemini 2.5 Flash / 2.0 Flash Multimodal Vision API</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Database &amp; ORM:</strong> PostgreSQL, Prisma ORM with Transactional Integrity</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Authentication:</strong> Google OAuth 2.0 (@ua.edu.ph), HttpOnly JWT Cookies, Scrypt</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Network Integration:</strong> IEEE 802 / RFC 7042 bitwise validator, pfSense Captive Portal</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Cloud Deployment:</strong> Vercel Global Edge CDN, Render Web Service, Render PostgreSQL</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-secondary"><strong className="text-light">Client / Institution:</strong> University of the Assumption (OMISS - Office of the MIS &amp; Services)</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* OCLEAR DENTAL CLINIC PRACTICE MANAGEMENT & PATIENT PORTAL ECOSYSTEM */}
            {activeModal === 'oclear' && (
              <div>
                <ProjectGallery id="oclearCarousel" images={oclearImages} />

                {/* Live Interactive Cloud Demo Callout */}
                <div className="p-3 mb-4 rounded bg-dark border border-warning shadow-sm">
                  <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <span className="badge bg-warning text-dark fw-bold">
                          <i className="bi bi-broadcast me-1"></i>LIVE INTERACTIVE CLOUD DEMO
                        </span>
                        <span className="badge bg-success text-white fw-bold">● ONLINE / READY</span>
                        <span className="badge bg-primary text-white fw-bold">Active Beta</span>
                      </div>
                      <h5 className="text-warning fw-bold mb-1">O'Clear Dental Clinic — Live Cloud Showcase</h5>
                      <p className="small text-white-50 mb-2">
                        Experience the live system showcase featuring online patient appointment scheduling, real-time SMS &amp; email notification triggers, clinical EHR records, supplies inventory control, and integrated billing.
                      </p>
                      {/* Verified Practice Owner Callout */}
                      <div className="p-2 rounded bg-black border border-warning d-inline-flex align-items-center gap-2">
                        <i className="bi bi-patch-check-fill text-warning fs-5 flex-shrink-0" />
                        <div>
                          <div className="d-flex align-items-center gap-2">
                            <span className="text-light fw-bold" style={{ fontSize: '0.85rem' }}>Dr. Claire Ann T. Cordova</span>
                            <span className="badge bg-warning text-dark fw-bold" style={{ fontSize: '0.65rem' }}>Owner / Client</span>
                          </div>
                          <div className="text-white-50" style={{ fontSize: '0.75rem' }}>
                            Dentist &bull; Contact: <a href="tel:09179758276" className="text-warning text-decoration-none fw-semibold">0917-975-8276</a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <a
                        href="https://uzndnmatibodoim9edym4azt.187.77.131.56.sslip.io/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center gap-2 px-3 py-2 text-nowrap shadow"
                      >
                        <i className="bi bi-play-circle-fill"></i>
                        <span>Launch Live Demo ↗</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* ARCHITECTURAL HIGHLIGHTS & TECH SPECIFICATIONS */}
                <div className="mb-4">
                  <h5 className="text-warning fw-bold mb-3">
                    <i className="bi bi-cpu-fill me-2"></i>System Architecture &amp; Technology Stack Specifications
                  </h5>
                  <div className="p-3 rounded bg-dark border border-secondary">
                    <div className="row g-2 small">
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Frontend Core:</strong> Modern ES6+ Architecture, Mobile-First Luxury UI/UX, CSS3 Variables, PWA Manifest</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Backend API:</strong> Node.js Native HTTP REST Server, Scalable Routing, Zero-Dependency Architecture</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Data Persistence:</strong> Multi-Entity JSON Document Store with Safe Atomic Serialization (Appointments, Patients, Services, Inventory, Billing, Users)</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Digital Payments:</strong> PayMongo Checkout &amp; QR Ph Integration (National Standard QR, E-Wallets &amp; Credit Cards)</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">SMS Gateway:</strong> Semaphore SMS API for Automated Instant Patient Booking &amp; Reminder Confirmations</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Email Engine:</strong> Resend Transactional Email API for High-Deliverability Booking Dispatches</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Deployment:</strong> Docker Containerized Services, Docker Compose, Vercel Serverless Ready</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-secondary"><strong className="text-light">Security &amp; RBAC:</strong> Role-Based Access Control, Session Verification, Safe Data Sanitization</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5 CORE CLINICAL ENGINES */}
                <div className="mb-4">
                  <h5 className="text-warning fw-bold mb-3">
                    <i className="bi bi-diagram-3-fill me-2"></i>5 Core Operational &amp; Clinical Management Engines
                  </h5>
                  <div className="row g-3">
                    {/* Engine 1 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-calendar-check me-2"></i>1. Public Web Portal &amp; Real-Time Booking Engine
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Patient-facing luxury portal designed to elevate clinic credibility and automate intake:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Brand Presentation:</strong> Showcases clinical disciplines, doctor credentials (Dr. Claire Ann T. Cordova), operatory facilities, and location logistics.</div>
                          <div className="mt-1">• <strong>Automated Booking Dispatch:</strong> Real-time patient appointment booking with automated scheduling validation.</div>
                          <div className="mt-1">• <strong>Dual-Channel Notifications:</strong> Dispatches instant SMS alerts via Semaphore and branded emails via Resend to eliminate appointment no-shows.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 2 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-person-lines-fill me-2"></i>2. Electronic Health Records (EHR) &amp; Patient Monitoring
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Centralized digital health charting and patient treatment monitoring:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Comprehensive Patient Records:</strong> Tracks demographics, direct contact channels (Phone, Viber, Email), and accredited HMO providers (e.g., Maxicare).</div>
                          <div className="mt-1">• <strong>Ongoing Treatment Progression:</strong> Monitors active multi-session dental treatments (such as Orthodontic aligner stages and root canal therapy).</div>
                          <div className="mt-1">• <strong>Clinical Recall History:</strong> Maintains longitudinal records of past consultations, clinical notes, and scheduled upcoming visits.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 3 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-cash-coin me-2"></i>3. Point of Sale (POS) &amp; Integrated Billing Engine
                        </h6>
                        <p className="text-white-50 small mb-2">
                          High-efficiency front-desk billing and omnichannel revenue collection:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Dynamic Dental Invoicing:</strong> Fast service selection across preventive, restorative, orthodontics, oral surgery, and prosthodontics catalogs.</div>
                          <div className="mt-1">• <strong>PayMongo Digital Payments:</strong> Native integration with PayMongo Checkout supporting QR Ph, GCash, Maya, and credit/debit cards.</div>
                          <div className="mt-1">• <strong>Multi-Tender Settlement:</strong> Seamless handling of cash, card, and online transactions with instant billing status updates.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 4 */}
                    <div className="col-md-6">
                      <div className="p-3 rounded bg-dark border border-secondary h-100">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-box-seam me-2"></i>4. Dental Consumables &amp; Supplies Inventory System
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Automated inventory governance tailored for clinical materials and pharmaceuticals:
                        </p>
                        <div className="text-light small ps-2">
                          <div>• <strong>Real-Time Stock Auditing:</strong> Tracks quantities for composites, orthodontic brackets, dental anesthetics, and sterilized supplies.</div>
                          <div className="mt-1">• <strong>Reorder Threshold Alerts:</strong> Automatic visual warnings for low-stock consumables to guarantee uninterrupted operatory procedures.</div>
                          <div className="mt-1">• <strong>Supplies Utilization Tracking:</strong> Accurately links material expenditures and usage to clinical operations.</div>
                        </div>
                      </div>
                    </div>

                    {/* Engine 5 */}
                    <div className="col-12">
                      <div className="p-3 rounded bg-dark border border-secondary">
                        <h6 className="text-warning fw-bold mb-2">
                          <i className="bi bi-sliders me-2"></i>5. Administrative File Maintenance, RBAC &amp; System Configuration
                        </h6>
                        <p className="text-white-50 small mb-2">
                          Master data governance ensuring clinic operational flexibility and security:
                        </p>
                        <div className="row g-2 text-light small ps-2">
                          <div className="col-md-4">
                            <strong>• Services &amp; Pricing Master:</strong> Dynamic file maintenance for dental service categories, duration schedules, standard pricing, and fee ranges.
                          </div>
                          <div className="col-md-4">
                            <strong>• User Governance &amp; Staff RBAC:</strong> Secure credentials management and role segregation between attending dentists, hygienists, and front-desk staff.
                          </div>
                          <div className="col-md-4">
                            <strong>• Clinic Config Engine:</strong> Centralized management of clinic operating hours, contact details, SMS/Email provider API keys, and notification templates.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'design' && (
              <div>
                {/* Category Filters */}
                <div className="d-flex flex-wrap gap-2 mb-3 align-items-center justify-content-between">
                  <div className="d-flex flex-wrap gap-1">
                    {['All', 'Logos', 'Packaging & FMCG', 'Photography', 'Print & Branding'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setDesignCategory(cat);
                          setDesignIndex(0);
                        }}
                        className={`btn btn-sm ${
                          designCategory === cat
                            ? 'btn-warning text-dark fw-bold'
                            : 'btn-outline-secondary text-light'
                        }`}
                        style={{ fontSize: '0.8rem' }}
                      >
                        {cat === 'All' ? `All Works (${designImages.length})` : cat}
                      </button>
                    ))}
                  </div>
                  <span className="badge bg-secondary text-light font-monospace">
                    {filteredDesignImages.length > 0
                      ? `${safeDesignIndex + 1} / ${filteredDesignImages.length}`
                      : '0 / 0'}
                  </span>
                </div>

                {/* Main Showcase Viewer */}
                {currentDesignItem && (
                  <div className="position-relative bg-dark rounded border border-warning overflow-hidden mb-3 text-center">
                    <div
                      className="d-flex align-items-center justify-content-center p-2"
                      style={{ minHeight: '400px', maxHeight: '480px', backgroundColor: '#0a0a0a' }}
                    >
                      <img
                        src={currentDesignItem.src}
                        alt={currentDesignItem.alt}
                        className="img-fluid rounded"
                        style={{ maxHeight: '450px', objectFit: 'contain' }}
                      />
                    </div>

                    {/* Navigation Buttons */}
                    <button
                      type="button"
                      onClick={() =>
                        setDesignIndex((prev) =>
                          prev === 0 ? filteredDesignImages.length - 1 : prev - 1
                        )
                      }
                      className="btn btn-dark text-warning position-absolute start-0 top-50 translate-middle-y ms-2 border border-secondary shadow"
                      style={{ opacity: 0.85, zIndex: 10 }}
                      aria-label="Previous artwork"
                    >
                      <i className="bi bi-chevron-left fs-4"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDesignIndex((prev) =>
                          prev === filteredDesignImages.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="btn btn-dark text-warning position-absolute end-0 top-50 translate-middle-y me-2 border border-secondary shadow"
                      style={{ opacity: 0.85, zIndex: 10 }}
                      aria-label="Next artwork"
                    >
                      <i className="bi bi-chevron-right fs-4"></i>
                    </button>

                    {/* Caption Bar */}
                    <div className="p-2 bg-black border-top border-secondary d-flex flex-wrap justify-content-between align-items-center px-3">
                      <div className="text-start">
                        <span className="badge bg-warning text-dark me-2">{currentDesignItem.category}</span>
                        <strong className="text-light">{currentDesignItem.caption}</strong>
                      </div>
                      <span className="text-white-50 small font-monospace">
                        Artwork {safeDesignIndex + 1} of {filteredDesignImages.length}
                      </span>
                    </div>
                  </div>
                )}

                {/* Thumbnail Strip */}
                <div
                  className="d-flex gap-2 overflow-auto pb-2 mb-3"
                  style={{ maxHeight: '95px' }}
                >
                  {filteredDesignImages.map((img, idx) => (
                    <img
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      onClick={() => setDesignIndex(idx)}
                      className={`rounded cursor-pointer border ${
                        safeDesignIndex === idx ? 'border-warning border-2 shadow' : 'border-secondary opacity-75'
                      }`}
                      style={{
                        width: '74px',
                        height: '62px',
                        objectFit: 'cover',
                        cursor: 'pointer',
                        backgroundColor: '#111',
                        flexShrink: 0
                      }}
                    />
                  ))}
                </div>

                {/* Creative Bio & Suite */}
                <div className="p-3 rounded bg-dark border border-secondary">
                  <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                    <h6 className="text-warning fw-bold mb-0">Professional Summary &amp; Creative Tooling:</h6>
                    <span className="badge bg-outline-warning text-warning border border-warning">5+ Years Experience</span>
                  </div>
                  <p className="text-white-50 small mb-2">
                    Extensive leadership in freelance graphic design, professional brand identity systems, high-speed sports &amp; portrait photography, FMCG commercial packaging, and multimedia advertising solutions.
                  </p>
                  <div className="d-flex flex-wrap gap-2 pt-1">
                    {['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Lightroom', 'Adobe Premiere Pro', 'CorelDRAW', 'Figma'].map((tool) => (
                      <span key={tool} className="badge bg-black text-warning border border-secondary px-2 py-1">
                        <i className="bi bi-check2-circle me-1"></i>{tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer border-top border-secondary d-flex justify-content-between align-items-center">
            {activeModal === 'posynctify' ? (
              <a
                href="http://i41hiagpd95rj79rh3habdao.187.77.131.56.sslip.io/?fbclid=IwY2xjawVz4clleHRuA2FlbQIxMABwZG9mBWJyaWQRMU1maDVQeGhWUHM0THUxRVpzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfGVMCciOB3Rv_8_DvLZvzVHWoOlqPAR48qTPXHbv9HH-jdL0cE06pzmwydiU_aem_XfZ-dxvXPPA5GOyx2bE6rA#flexibility"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center gap-1.5"
              >
                <i className="bi bi-play-circle-fill"></i>
                <span>Launch Live Demo ↗</span>
              </a>
            ) : activeModal === 'arunafeltz' ? (
              <a
                href="https://arunafeltzcomputerpos.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center gap-1.5"
              >
                <i className="bi bi-box-arrow-up-right"></i>
                <span>Visit Production Portal ↗</span>
              </a>
            ) : activeModal === 'uamesh' ? (
              <a
                href="https://uamesh.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center gap-1.5"
              >
                <i className="bi bi-shield-lock-fill"></i>
                <span>Launch Live Portal ↗</span>
              </a>
            ) : activeModal === 'syncin' ? (
              <div className="d-flex flex-wrap gap-2">
                <a
                  href="https://syncin.ua-cit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-warning fw-bold text-dark d-inline-flex align-items-center gap-1.5"
                >
                  <i className="bi bi-box-arrow-up-right"></i>
                  <span>Launch Live Web App ↗</span>
                </a>
                <a
                  href="https://drive.google.com/drive/u/0/folders/1lhS19P6QrQW9lFaqE8Ct1OL_rPzquQJ4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-warning fw-bold d-inline-flex align-items-center gap-1.5"
                >
                  <i className="bi bi-download"></i>
                  <span>Download .EXE &amp; .APK (Drive) ↗</span>
                </a>
              </div>
            ) : <div />}
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
