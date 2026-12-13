import React, { useState, useRef, useEffect } from 'react';

export function HomeActions() {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTyping, setIsTyping] = useState(false);
  const [showInitial, setShowInitial] = useState(true);
  const [commandLog, setCommandLog] = useState([]);

  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  const initialTelemetry = (
    <div key="init-telemetry" className="terminal-telemetry-block mb-3">
      <div className="mb-2">
        <span className="text-warning fw-bold">parungao@system-core:~$</span>{' '}
        <span className="text-light">./system-profile --inspect --flagships</span>
      </div>
      <div className="text-white-50 mb-2 font-monospace">================ ENTERPRISE SYSTEM TELEMETRY ================</div>
      <div className="mb-2 p-2 rounded border border-success bg-black small">
        <span className="text-success fw-bold">● FREELANCE STATUS: OPEN FOR PROJECTS</span>
        <div className="text-light">End-to-End Custom Software Development — Web Apps • Mobile Apps • Desktop LAN Suites • Cloud POS &amp; ERPs • Booking Portals • AI Automation</div>
      </div>
      <div className="mb-2">
        <div><strong className="text-warning">[CAPSTONE]</strong> POSynctify — Cloud POS &amp; Universal Business Management Platform (Live Demo)</div>
        <div className="text-white-50 small ps-2">React 19 • Node.js • PostgreSQL • Prisma ORM • IndexedDB Offline-First • PayMongo QR Ph • Docker</div>
      </div>
      <div className="mb-2">
        <div><strong className="text-info">[FLAGSHIP 1]</strong> MedC Enterprise 3-App LAN Drugstore POS &amp; ERP (Active On-Premise)</div>
        <div className="text-white-50 small ps-2">Electron • React 18 • Express • SQLite WAL • PCS/BOX Unit Matrix • Batch FIFO Expiry • 3 Desktop Apps</div>
      </div>
      <div className="mb-2">
        <div><strong className="text-warning">[FLAGSHIP 2]</strong> Arunafeltz Multi-Branch Cloud POS &amp; ERP (Active Production)</div>
        <div className="text-white-50 small ps-2">React 18 • Vite • Tailwind • Node.js • PostgreSQL (Prisma ACID) • Serialized PO &amp; Repair</div>
      </div>
      <div className="mb-2">
        <div><strong className="text-success">[INSTITUTIONAL]</strong> Sync In — Smart Attendance &amp; Cryptographic Sessions (Active Production)</div>
        <div className="text-white-50 small ps-2">React Native • Expo • Electron • Django REST • DSA SHA-256 Signatures • Dynamic Interval QR</div>
      </div>
      <div className="mb-2">
        <div><strong className="text-danger">[INSTITUTIONAL]</strong> UA Mesh — Campus Network Device Authorization Portal (Active Production)</div>
        <div className="text-white-50 small ps-2">Gemini 2.5 Flash Vision AI • RFC 7042 Randomized MAC Guard • pfSense Captive Portal Integration</div>
      </div>
      <div>
        <div><strong className="text-light">[CLINICAL ERP]</strong> O&apos;Clear Dental Clinic — Practice Management &amp; Patient Portal <span className="badge bg-primary text-white fw-bold ms-1">Active Ongoing Development</span></div>
        <div className="text-white-50 small ps-2">Node.js • PayMongo Digital Payments • Semaphore SMS • Resend Email • Patient EHR • Dental Inventory POS</div>
      </div>
      <div className="text-white-50 mt-2 mb-2 font-monospace">=============================================================</div>
    </div>
  );

  const commands = {
    help: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold mb-2">Available Terminal Commands:</div>
        <div className="row g-1 small">
          <div className="col-sm-6"><span className="text-warning fw-bold">who is joshua</span> - Full developer &amp; technician summary</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">projects</span> - List all flagship &amp; ongoing systems</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">posynctify</span> - POSynctify Capstone Cloud &amp; Offline-First POS</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">medc</span> - MedC 3-App LAN Drugstore Suite</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">arunafeltz</span> - Arunafeltz Multi-Branch Cloud POS &amp; ERP</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">syncin</span> - Sync In Crypto Attendance Platform</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">uamesh</span> - UA Mesh Campus Network &amp; AI MAC Portal</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">oclear</span> - O&apos;Clear Dental Clinic (Ongoing ERP)</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">stack</span> - Complete Full-Stack &amp; Hardware tools</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">about</span> - Joshua Parungao background &amp; role</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">experience</span> - Tech, IT Support &amp; Creative Leadership</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">education</span> - University of the Assumption (BSIT)</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">contact</span> - Direct email, Facebook, Instagram</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">resume</span> - Open Professional Resume</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">cv</span> - Open Full Curriculum Vitae</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">ls</span> - List virtual system directories</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">status</span> - Re-run enterprise production telemetry</div>
          <div className="col-sm-6"><span className="text-warning fw-bold">clear</span> - Clear terminal screen buffer</div>
        </div>
      </div>
    ),

    'who is joshua': () => (
      <div className="p-3 border border-warning rounded bg-black my-2 font-monospace" style={{ boxShadow: '0 0 15px rgba(244, 201, 0, 0.25)' }}>
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-1 border-bottom border-secondary pb-2 mb-2">
          <span className="text-warning fw-bold fs-6">
            <i className="bi bi-person-badge-fill me-1"></i> JOSHUA OPLE PARUNGAO
          </span>
          <span className="badge bg-warning text-dark fw-bold">Freelance Full-Stack Developer &amp; Systems Architect</span>
        </div>

        <div className="text-light small mb-2" style={{ lineHeight: '1.6' }}>
          Independent Freelance Full-Stack Software Developer, Custom Systems Architect, and Hands-on IT Support Specialist capable of building any custom web, mobile, desktop, or enterprise business system end-to-end. Studied Bachelor of Science in Information Technology (BSIT) at the University of the Assumption with consistent academic honors (3x President&apos;s Lister, 1x Dean&apos;s Lister, and IT Quiz Bee Champion).
        </div>

        <div className="row g-2 small mb-2">
          <div className="col-12 col-md-6">
            <span className="text-info fw-bold">► ENTERPRISE SOFTWARE ENGINEERING:</span>
            <div className="text-white-50 ps-2">
              • Mission-critical Cloud ERPs &amp; Multi-Branch POS<br/>
              • 3-App Offline-First Desktop LAN Suites (Electron, SQLite WAL)<br/>
              • Relational Database Engineering (PostgreSQL, Prisma ACID)<br/>
              • AI Multimodal Vision OCR (Gemini 2.5) &amp; RFC 7042 Validation
            </div>
          </div>
          <div className="col-12 col-md-6">
            <span className="text-warning fw-bold">► IT SUPPORT &amp; HARDWARE TECHNICIAN:</span>
            <div className="text-white-50 ps-2">
              • PC &amp; Laptop Diagnostics, Assembly, Formatting &amp; Repairs<br/>
              • CCTV Surveillance Camera Systems &amp; Security Setup<br/>
              • Office Printer Servicing, Continuous Ink (CISS) &amp; Print Servers<br/>
              • LAN Network Engineering, Structured Cabling, Routers &amp; Switches
            </div>
          </div>
        </div>

        <div className="p-2 rounded bg-dark border border-secondary mb-2 small">
          <span className="text-success fw-bold">► VERIFIED INDUSTRY CREDENTIALS &amp; CERTIFICATIONS:</span>
          <div className="text-white ps-2 mt-1">
            ✓ <strong>IT Specialist - Cybersecurity</strong> (Certiport Pearson VUE &amp; CertNexus)<br/>
            ✓ <strong>IT Specialist - Databases</strong> (Certiport Pearson VUE)<br/>
            ✓ <strong>CCNA: Introduction to Networks</strong> (Cisco Networking Academy • UA)<br/>
            ✓ <strong>AWS Academy Graduate</strong> (Cloud Foundations - 20 Hours Completed)
          </div>
        </div>

        <div className="small mb-2">
          <span className="text-warning fw-bold">► PRODUCTION SYSTEMS &amp; ACTIVE PORTFOLIO:</span>
          <div className="text-white-50 ps-2">
            • <strong>POSynctify (Capstone):</strong> Universal Cloud &amp; Offline-First POS Platform (Live Demo)<br/>
            • <strong>MedC:</strong> 3-App Desktop LAN Drugstore POS &amp; Inventory Suite (Active On-Premise)<br/>
            • <strong>Arunafeltz:</strong> Multi-Branch Cloud POS &amp; Serialized ERP (Active Production)<br/>
            • <strong>Sync In:</strong> Cross-Platform Attendance with DSA SHA-256 Signatures (Active at UA)<br/>
            • <strong>UA Mesh:</strong> AI Vision MAC Validator &amp; Campus Network Auth (Active at UA OMISS)<br/>
            • <strong>O&apos;Clear Dental Clinic:</strong> Practice Management &amp; Patient Portal <span className="badge bg-primary text-white ms-1">Active Ongoing Development</span><br/>
            • <strong>Creative Portfolio:</strong> 5+ Years Branding, Packaging Design &amp; Commercial Photography
          </div>
        </div>

        <div className="pt-2 border-top border-secondary d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span className="text-white-50 small">
            Mobile: <a href="tel:09610388378" className="text-warning text-decoration-underline">0961-038-8378</a> &bull; <a href="tel:09052217707" className="text-warning text-decoration-underline">0905-221-7707</a> &bull; <a href="tel:09633098692" className="text-warning text-decoration-underline">0963-309-8692</a>
          </span>
          <span className="badge bg-black border border-success text-success">Open for Freelance Projects</span>
        </div>
      </div>
    ),

    projects: () => (
      <div className="my-2">
        {/* POSynctify Capstone */}
        <div className="p-2 border border-warning rounded mb-2 bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-warning fw-bold">★ POSynctify — Cloud POS &amp; Universal Business Management Platform</span>
            <span className="badge bg-primary text-white fw-bold">Featured Capstone</span>
          </div>
          <div className="text-white small mb-1">Next-gen offline-first Cloud POS &amp; business management system for retail, wholesale, and service enterprises.</div>
          <div className="text-white-50 small mb-2">• Offline-First IndexedDB • PayMongo QR Ph • SMTP Warranty e-Receipts • Customer AR Financing • 6-Layer Analytics</div>
          <div className="d-flex gap-2">
            <a href="http://i41hiagpd95rj79rh3habdao.187.77.131.56.sslip.io/?from=portfolio" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary py-0 px-2 fw-bold text-white">
              Live Demo ↗
            </a>
            <a href="#projects" className="btn btn-sm btn-outline-warning py-0 px-2">Jump to Section ↓</a>
          </div>
        </div>

        {/* MedC */}
        <div className="p-2 border border-info rounded mb-2 bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-info fw-bold">★ MedC Enterprise 3-App LAN Drugstore POS &amp; ERP</span>
            <span className="badge bg-info text-dark fw-bold">Active On-Premise LAN</span>
          </div>
          <div className="text-white small mb-1">Mission-critical 3-app desktop LAN suite (Server, Cashier POS, Store Admin) in Dolores, CSFP.</div>
          <div className="text-white-50 small mb-2">• PCS/BOX Conversion • Batch FIFO Expiry • 1-Char OmniSearch • SQLite WAL Mode</div>
          <a href="#projects" className="btn btn-sm btn-outline-info py-0 px-2">Jump to Section ↓</a>
        </div>

        {/* Arunafeltz */}
        <div className="p-2 border border-warning rounded mb-2 bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-warning fw-bold">★ Arunafeltz Enterprise Multi-Branch Cloud POS &amp; ERP</span>
            <span className="badge bg-warning text-dark fw-bold">Active Production</span>
          </div>
          <div className="text-white small mb-1">Production multi-branch system for computer hardware retailers (CSFP &amp; Mabalacat).</div>
          <div className="text-white-50 small mb-2">• Serialized Barcodes • 5-Tier RBAC • Split Payments • Quotation Engine</div>
          <div className="d-flex gap-2">
            <a href="https://arunafeltzcomputerpos.cloud/" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-warning py-0 px-2">
              Production Portal ↗
            </a>
            <a href="#projects" className="btn btn-sm btn-outline-warning py-0 px-2">Jump to Section ↓</a>
          </div>
        </div>

        {/* Sync In */}
        <div className="p-2 border border-success rounded mb-2 bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-success fw-bold">★ Sync In — Smart Attendance &amp; Cryptographic Sessions</span>
            <span className="badge bg-success text-white fw-bold">Active Production (UA)</span>
          </div>
          <div className="text-white small mb-1">Active attendance platform deployed at University of the Assumption.</div>
          <div className="text-white-50 small mb-2">• React Native Mobile Scanner • Electron LAN Kiosk • DSA SHA-256 Signatures • Dynamic Interval QR</div>
          <div className="d-flex flex-wrap gap-2">
            <a href="https://syncin.ua-cit.com/" target="_blank" rel="noreferrer" className="btn btn-sm btn-success py-0 px-2 fw-bold">
              Live Web App ↗
            </a>
            <a href="https://drive.google.com/drive/u/0/folders/1lhS19P6QrQW9lFaqE8Ct1OL_rPzquQJ4" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-warning py-0 px-2 fw-bold">
              EXE &amp; APK ↗
            </a>
            <a href="#projects" className="btn btn-sm btn-outline-success py-0 px-2">Jump to Section ↓</a>
          </div>
        </div>

        {/* UA Mesh */}
        <div className="p-2 border border-danger rounded mb-2 bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-danger fw-bold">★ UA Mesh — Campus Network Device Authorization Portal</span>
            <span className="badge bg-danger text-white fw-bold">Active Production (UA OMISS)</span>
          </div>
          <div className="text-white small mb-1">Campus network captive portal manager for University of the Assumption (OMISS).</div>
          <div className="text-white-50 small mb-2">• Multimodal Gemini Vision AI • RFC 7042 MAC Guard • One-Time Replacement Limit • pfSense Integration</div>
          <div className="d-flex gap-2">
            <a href="https://uamesh.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary py-0 px-2 fw-bold text-white">
              Live Portal ↗
            </a>
            <a href="#projects" className="btn btn-sm btn-outline-danger py-0 px-2">Jump to Section ↓</a>
          </div>
        </div>

        {/* O'Clear Dental Clinic (Ongoing) */}
        <div className="p-2 border border-primary rounded mb-2 bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-info fw-bold">★ O&apos;Clear Dental Clinic — Enterprise Practice Management &amp; Patient Portal</span>
            <span className="badge bg-primary text-white fw-bold">Ongoing Development</span>
          </div>
          <div className="text-white small mb-1">Comprehensive dental clinic ERP, online patient scheduling, EHR records, and digital cashiering.</div>
          <div className="text-white-50 small mb-2">• PayMongo Payments • Semaphore SMS Gateway • Resend Email API • Supply Inventory Tracking</div>
          <div className="d-flex gap-2">
            <a href="https://uzndnmatibodoim9edym4azt.187.77.131.56.sslip.io/" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-info py-0 px-2 fw-bold">
              Live Demo ↗
            </a>
            <a href="#projects" className="btn btn-sm btn-outline-primary py-0 px-2">Jump to Section ↓</a>
          </div>
        </div>

        {/* Design Portfolio */}
        <div className="p-2 border border-secondary rounded bg-black">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-1">
            <span className="text-light fw-bold">★ Comprehensive Profile in Editing, Design, and Photography</span>
            <span className="badge bg-secondary text-white">Creative Portfolio</span>
          </div>
          <div className="text-white small mb-1">Professional summary of commercial packaging, branding, social media advertising, and photography.</div>
          <a href="#projects" className="btn btn-sm btn-outline-light py-0 px-2 mt-1">
            View in Projects Section ↓
          </a>
        </div>
      </div>
    ),

    posynctify: () => (
      <div className="p-2 border border-warning rounded bg-black my-1">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-1">
          <span className="text-warning fw-bold fs-6">POSynctify — Cloud POS &amp; Universal Business Management Platform</span>
          <span className="badge bg-primary text-white">Featured Capstone</span>
        </div>
        <div className="text-white small mb-2">Universal Cloud Point of Sale &amp; Enterprise Management Capstone supporting both retail/wholesale and technical repair businesses.</div>
        <div className="text-white-50 small mb-2">
          • <strong>Resilience:</strong> Offline-first IndexedDB caching (Dexie.js) with automatic background PostgreSQL sync.<br/>
          • <strong>Payments:</strong> PayMongo QR Ph digital payment integration with real-time webhook confirmation.<br/>
          • <strong>Ledgers &amp; Analytics:</strong> Double-entry AR credit financing (3–24 mos), SMTP warranty e-receipts, and Six-Layer financial reports.<br/>
          • <strong>Stack:</strong> React 19, Vite, Tailwind CSS, Node.js, Express, Prisma ORM, PostgreSQL, Docker, Coolify.
        </div>
        <div className="d-flex flex-wrap gap-2">
          <a href="http://i41hiagpd95rj79rh3habdao.187.77.131.56.sslip.io/?from=portfolio" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary py-0 px-2 fw-bold text-white">
            Launch Live Demo ↗
          </a>
          <a href="#projects" className="btn btn-sm btn-outline-warning py-0 px-2">View in Projects Section ↓</a>
        </div>
      </div>
    ),

    uamesh: () => (
      <div className="p-2 border border-danger rounded bg-black my-1">
        <div className="text-danger fw-bold fs-6 mb-1">UA Mesh — Campus Network Device Authorization Portal</div>
        <div className="text-white small mb-2">Deployed at University of the Assumption (OMISS - Office of the Management Information Systems and Services).</div>
        <div className="text-white-50 small mb-2">
          • <strong>AI Engine:</strong> Google Gemini 2.5 Flash Vision AI extracts Wi-Fi MAC &amp; IDs from screenshots.<br/>
          • <strong>Security:</strong> RFC 7042 bitwise randomized MAC detection blocks spoofed devices.<br/>
          • <strong>Policy:</strong> Enforceable 1-time student device replacement limit with reason auditing.<br/>
          • <strong>Network Sync:</strong> 1-click clipboard export formatted for pfSense captive portal allowed MAC list.
        </div>
        <div className="d-flex gap-2">
          <a href="https://uamesh.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary py-0 px-2 fw-bold text-white">
            Open Live Portal ↗
          </a>
          <a href="#projects" className="btn btn-sm btn-outline-danger py-0 px-2">View in Projects Section ↓</a>
        </div>
      </div>
    ),

    syncin: () => (
      <div className="p-2 border border-success rounded bg-black my-1">
        <div className="text-success fw-bold fs-6 mb-1">Sync In — Cross-Platform Smart Attendance &amp; Cryptographic Sessions</div>
        <div className="text-white small mb-2">Deployed at University of the Assumption (UA IT Department &amp; Campus Events).</div>
        <div className="text-white-50 small mb-2">
          • <strong>Anti-Tamper Cryptography:</strong> DSA (Digital Signature Algorithm with SHA-256) signature verification.<br/>
          • <strong>Dynamic QR Rotation:</strong> Rolling server-enforced interval QR prevents screenshots &amp; proxying.<br/>
          • <strong>Cross-Platform:</strong> React Native / Expo mobile scanner app + Electron desktop LAN kiosk.<br/>
          • <strong>Backend:</strong> Django REST Framework, Python, SafeStorage credential vault.
        </div>
        <div className="d-flex flex-wrap gap-2 mt-2">
          <a href="https://syncin.ua-cit.com/" target="_blank" rel="noreferrer" className="btn btn-sm btn-success py-0 px-2 fw-bold">
            Launch Live Web App ↗
          </a>
          <a href="https://drive.google.com/drive/u/0/folders/1lhS19P6QrQW9lFaqE8Ct1OL_rPzquQJ4" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-warning py-0 px-2 fw-bold">
            Download .EXE &amp; .APK ↗
          </a>
          <a href="#projects" className="btn btn-sm btn-outline-success py-0 px-2">View in Projects Section ↓</a>
        </div>
      </div>
    ),

    arunafeltz: () => (
      <div className="p-2 border border-warning rounded bg-black my-1">
        <div className="text-warning fw-bold fs-6 mb-1">Arunafeltz — Enterprise Multi-Branch Cloud POS, Inventory &amp; Service ERP</div>
        <div className="text-white small mb-2">Active Production Client ERP for computer hardware retail stores and service centers.</div>
        <div className="text-white-50 small mb-2">
          • <strong>Verified Client / Owner:</strong> Mylene Bambie Malit (0919-080-8975) — Businesswoman.<br/>
          • <strong>Stack:</strong> React 18, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, Prisma ORM.<br/>
          • <strong>Inventory:</strong> Strict serialized barcode unit traceability from PO ingestion to POS sale.<br/>
          • <strong>Integrity:</strong> Prisma interactive ACID transactions guarantee zero ghost inventory.<br/>
          • <strong>Modules:</strong> Technician job orders, custom PC builder, thermal ESC/POS receipt generation.
        </div>
        <div className="d-flex gap-2">
          <a href="https://arunafeltzcomputerpos.cloud/" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-warning py-0 px-2">
            Production Portal ↗
          </a>
          <a href="#projects" className="btn btn-sm btn-outline-warning py-0 px-2">View in Projects Section ↓</a>
        </div>
      </div>
    ),

    medc: () => (
      <div className="p-2 border border-info rounded bg-black my-1">
        <div className="text-info fw-bold fs-6 mb-1">MedC — Enterprise 3-App LAN Drugstore POS &amp; ERP</div>
        <div className="text-white small mb-2">On-premise pharmacy and medical supply management suite (Dolores, CSFP).</div>
        <div className="text-white-50 small mb-2">
          • <strong>Verified Client / Owner:</strong> Shiem Mas Sison (0961-541-3646) — Businessman.<br/>
          • <strong>3 Desktop Apps:</strong> MEDC.S Server.exe, MEDC.CSM Cashier.exe, MEDC.SASM Store Admin.exe.<br/>
          • <strong>Matrix:</strong> Dynamic Box vs Piece (PCS ↔ BOX) unit conversion formulas.<br/>
          • <strong>Safety:</strong> Batch-level FIFO Expiry Tracking with 1-click audited disposal.<br/>
          • <strong>Performance:</strong> SQLite WAL mode on dedicated gigabit on-premise network.
        </div>
        <a href="#projects" className="btn btn-sm btn-outline-info py-0 px-2">View in Projects Section ↓</a>
      </div>
    ),

    oclear: () => (
      <div className="p-2 border border-info rounded bg-black my-1">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-1">
          <span className="text-info fw-bold fs-6">O&apos;Clear Dental Clinic — Enterprise Practice Management &amp; Patient Portal</span>
          <span className="badge bg-primary text-white">Active Ongoing Development</span>
        </div>
        <div className="text-white small mb-2">Complete clinic ERP and patient engagement web platform (Ongoing Development).</div>
        <div className="text-white-50 small mb-2">
          • <strong>Verified Client / Owner:</strong> Dr. Claire Ann T. Cordova (0917-975-8276) — Dentist.<br/>
          • <strong>Integrations:</strong> PayMongo online payment gateway, Semaphore SMS gateway, Resend email.<br/>
          • <strong>Features:</strong> Patient EHR treatment records, dental inventory supply tracking, appointment calendar.
        </div>
        <div className="d-flex gap-2">
          <a href="https://uzndnmatibodoim9edym4azt.187.77.131.56.sslip.io/" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-info py-0 px-2 fw-bold">
            Live Demo ↗
          </a>
          <a href="#projects" className="btn btn-sm btn-outline-secondary py-0 px-2">View in Projects Section ↓</a>
        </div>
      </div>
    ),

    stack: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold mb-1">Technical &amp; Hardware Stack:</div>
        <div><strong className="text-light">Languages &amp; Core:</strong> JavaScript (ES6+), TypeScript, Python, HTML5, CSS3, SQL</div>
        <div><strong className="text-light">Frontend &amp; Mobile:</strong> React 18 / 19, React Native, Expo, Vite, Tailwind CSS, Bootstrap 5</div>
        <div><strong className="text-light">Desktop LAN Apps :</strong> Electron (Multi-app Windows NSIS distribution), Electron IPC</div>
        <div><strong className="text-light">Backend Frameworks:</strong> Node.js, Express.js, Django REST Framework, RESTful APIs</div>
        <div><strong className="text-light">Databases &amp; ORM :</strong> PostgreSQL, Prisma ORM (ACID Transactions), SQLite (WAL Mode), MySQL</div>
        <div><strong className="text-light">IT Hardware &amp; LAN:</strong> PC/Laptop Assembly &amp; Diagnostics, CCTV Systems, Printer Servicing (CISS), pfSense, Structured Cabling</div>
        <div><strong className="text-light">AI &amp; Cryptography:</strong> Google Gemini 2.5 Flash Vision AI, DSA SHA-256 Signatures, QR Algorithms</div>
      </div>
    ),

    about: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold">Joshua Parungao</div>
        <div className="text-white-50">Freelance Full-Stack Software Developer, Custom Systems Architect &amp; IT Support Specialist</div>
        <div className="text-light small mt-1">
          Independent freelance developer capable of building any custom software system from scratch to production — web apps, mobile apps, offline-first desktop LAN suites, cloud ERPs, POS platforms, booking portals, and AI automation — paired with hands-on expertise in computer/laptop hardware repair, CCTV deployment, printer servicing, and LAN administration.
        </div>
      </div>
    ),

    experience: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold mb-1">Work Experience &amp; Leadership:</div>
        <div>• <strong>Student Apprentice:</strong> UA OMISS | August 2024 – Present (Network, Hardware Repairs, UA Mesh)</div>
        <div>• <strong>Full-Stack Developer, IT Specialist &amp; Creative Artist:</strong> Freelance | 2024 – Present (POS/ERP, Hardware, CCTV, LAN, Printers)</div>
        <div>• <strong>Graphic Artist:</strong> MTC Ads and General Merchandise | March 2024 – July 2024</div>
        <div>• <strong>Graphic Artist:</strong> Topbright Soap Manufacturing OPC | February 2023 – February 2024</div>
        <div>• <strong>Photographer / Graphic Artist / Editor:</strong> Cabalen Basketball Association | 2022 – February 2023</div>
      </div>
    ),

    education: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold">University of the Assumption</div>
        <div className="text-light">Studied <span className="text-warning">Bachelor of Science in Information Technology (BSIT)</span></div>
        <div className="text-white-50 small">Specialization in Enterprise Software Engineering, Database Administration, and Network Systems Operations.</div>
        <div className="text-warning small mt-1">Honors: 3x President&apos;s Lister (PL) • 1x Dean&apos;s Lister (DL) • InnovaIT 2025 Leadership Award • IT Quiz Showdown &amp; Design Dynamo (3rd Place) • IT Quiz Bee Champion</div>
      </div>
    ),

    contact: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold">Communication Channels:</div>
        <div>• Location: Pampanga, Philippines</div>
        <div>• Mobile / Tel: <a href="tel:09610388378" className="text-warning text-decoration-underline">0961-038-8378</a> &bull; <a href="tel:09052217707" className="text-warning text-decoration-underline">0905-221-7707</a> &bull; <a href="tel:09633098692" className="text-warning text-decoration-underline">0963-309-8692</a></div>
        <div>• Email: <a href="mailto:davensitsolutions@gmail.com" className="text-warning text-decoration-underline">davensitsolutions@gmail.com</a></div>
        <div>• Facebook: <a href="https://www.facebook.com/parungao.joshua.ople" target="_blank" rel="noreferrer" className="text-warning text-decoration-underline">fb.com/parungao.joshua.ople</a></div>
        <div>• Instagram: <a href="https://www.instagram.com/joshua.parungao/" target="_blank" rel="noreferrer" className="text-warning text-decoration-underline">@joshua.parungao</a></div>
        <div>• Credly: <a href="https://www.credly.com/users/joshua-parungao.ople" target="_blank" rel="noreferrer" className="text-warning text-decoration-underline">credly.com/users/joshua-parungao.ople</a></div>
        <div>• Jump to form: <a href="#contact" className="text-warning text-decoration-underline">#contact</a></div>
      </div>
    ),

    resume: () => (
      <div className="ps-2 py-1">
        <div className="text-warning fw-bold">Professional Resume:</div>
        <div className="text-light small mb-2">Verified professional document detailing software architecture, IT technician track records &amp; industry credentials.</div>
        <div className="d-flex flex-wrap gap-2">
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-warning text-dark py-0 px-2 fw-bold"
          >
            Open Resume (Print/PDF) ↗
          </a>
          <a
            href="/cv.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-info py-0 px-2 fw-bold text-info"
          >
            Open Full CV ↗
          </a>
        </div>
      </div>
    ),

    cv: () => (
      <div className="ps-2 py-1">
        <div className="text-info fw-bold">Curriculum Vitae (CV):</div>
        <div className="text-light small mb-2">Comprehensive academic and technical profile including coursework, InnovaIT 2025 awards, President&apos;s Lister honors, and production project architectures.</div>
        <div className="d-flex flex-wrap gap-2">
          <a
            href="/cv.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-info text-dark py-0 px-2 fw-bold"
          >
            Open Comprehensive CV (Print/PDF) ↗
          </a>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-warning py-0 px-2 fw-bold"
          >
            View Resume ↗
          </a>
        </div>
      </div>
    ),

    ls: () => (
      <div className="ps-2 py-1 font-monospace">
        <div className="text-info fw-bold">drwxr-xr-x  projects/</div>
        <div className="text-info fw-bold">drwxr-xr-x  stack/</div>
        <div className="text-light">-rw-r--r--  about.txt</div>
        <div className="text-light">-rw-r--r--  resume.pdf</div>
        <div className="text-success fw-bold">-rwxr-xr-x  contact.sh</div>
        <div className="text-warning fw-bold">-rwxr-xr-x  system-profile</div>
      </div>
    ),

    whoami: () => commands['who is joshua'](),
    date: () => <div className="ps-2 text-light">{new Date().toString()}</div>,
    sudo: () => <div className="text-danger ps-2">[SECURITY] User &apos;parungao&apos; already possesses unrestricted root &amp; schema execution privileges.</div>,
    status: () => initialTelemetry
  };

  // Aliases mapping
  const aliases = {
    '?': 'help',
    'commands': 'help',
    'menu': 'help',
    'who is joshua': 'who is joshua',
    'who is joshua?': 'who is joshua',
    'whois joshua': 'who is joshua',
    'whois': 'who is joshua',
    'who': 'who is joshua',
    'joshua': 'who is joshua',
    'profile': 'who is joshua',
    'summary': 'who is joshua',
    'proj': 'projects',
    'flagships': 'projects',
    'work': 'projects',
    'ua': 'uamesh',
    'ua-mesh': 'uamesh',
    'sync': 'syncin',
    'sync-in': 'syncin',
    'aruna': 'arunafeltz',
    'pharmacy': 'medc',
    'dental': 'oclear',
    'ongoing': 'oclear',
    'skills': 'stack',
    'tools': 'stack',
    'tech': 'stack',
    'bio': 'about',
    'exp': 'experience',
    'school': 'education',
    'socials': 'contact',
    'email': 'contact',
    'fb': 'contact',
    'ig': 'contact',
    'cv': 'cv',
    'curriculum': 'cv',
    'vitae': 'cv',
    'dir': 'ls',
    'cls': 'clear',
    'time': 'date',
    'su': 'sudo',
    './system-profile': 'status',
    './system-profile --inspect --flagships': 'status',
    './system-profile --inspect': 'status'
  };

  function executeCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const resolvedCmd = aliases[lower] || lower;

    setHistory(prev => [...prev, rawCmd]);
    setHistoryIndex(prev => prev + 1);

    if (resolvedCmd === 'clear') {
      setShowInitial(false);
      setCommandLog([]);
      setInputVal('');
      if (inputRef.current) inputRef.current.focus();
      return;
    }

    let outputElement = null;
    if (commands[resolvedCmd]) {
      outputElement = commands[resolvedCmd]();
    } else if (resolvedCmd.startsWith('echo ')) {
      outputElement = <div className="ps-2 text-light">{rawCmd.slice(5)}</div>;
    } else if (resolvedCmd.startsWith('cat ')) {
      const file = resolvedCmd.slice(4).trim();
      if (file.includes('about')) outputElement = commands.about();
      else if (file.includes('resume')) outputElement = commands.resume();
      else if (file.includes('contact')) outputElement = commands.contact();
      else if (file.includes('projects')) outputElement = commands.projects();
      else {
        outputElement = <div className="text-danger ps-2">cat: {file}: No such file or directory</div>;
      }
    } else {
      outputElement = (
        <div className="text-danger small mb-2 ps-2">
          command not found: <span className="text-white font-monospace">{rawCmd}</span>. Type <span className="text-warning fw-bold">help</span> or <span className="text-warning fw-bold">who is joshua</span> to view available system commands.
        </div>
      );
    }

    setCommandLog(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        cmd: rawCmd,
        output: outputElement
      }
    ]);

    setInputVal('');
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 10);
  }

  function handleQuickCommand(cmd) {
    if (isTyping) return;
    setIsTyping(true);

    let current = '';
    let i = 0;
    const interval = setInterval(() => {
      if (i < cmd.length) {
        current += cmd[i];
        setInputVal(current);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsTyping(false);
          executeCommand(cmd);
        }, 80);
      }
    }, 30);
  }

  function handleSubmit(e) {
    e.preventDefault();
    executeCommand(inputVal);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        const nextIndex = historyIndex > 0 ? historyIndex - 1 : 0;
        setHistoryIndex(nextIndex);
        setInputVal(history[nextIndex] || '');
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < history.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInputVal(history[nextIndex] || '');
      } else {
        setHistoryIndex(history.length);
        setInputVal('');
      }
      e.preventDefault();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = inputVal.toLowerCase().trim();
      const matches = Object.keys(commands).concat(Object.keys(aliases)).filter(c => c.startsWith(val));
      if (matches.length > 0) {
        setInputVal(matches[0]);
      }
    }
  }

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [commandLog, showInitial]);

  return (
    <div className="col-lg-7">
      <div
        className="terminal-window shadow-lg"
        onClick={() => inputRef.current && inputRef.current.focus()}
      >
        <div className="terminal-header d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <span className="terminal-dot dot-red" />
            <span className="terminal-dot dot-yellow" />
            <span className="terminal-dot dot-green" />
          </div>
          <span className="terminal-title">parungao@system-core: ~ (bash)</span>
          <span className="badge bg-success text-black small fw-bold" style={{ fontSize: '0.68rem', letterSpacing: '0.5px' }}>
            SYSTEM ONLINE
          </span>
        </div>

        <div className="terminal-body" ref={terminalBodyRef}>
          {showInitial && initialTelemetry}

          {commandLog.map(item => (
            <div key={item.id} className="mb-2">
              <div className="mb-1 font-monospace">
                <span className="text-warning fw-bold">parungao@system-core:~$</span>{' '}
                <span className="text-light">{item.cmd}</span>
              </div>
              <div className="terminal-cmd-res text-light small mb-2">{item.output}</div>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="terminal-input-line m-0 p-0">
            <span className="text-warning fw-bold text-nowrap font-monospace">parungao@system-core:~$</span>
            <input
              ref={inputRef}
              type="text"
              className="terminal-input font-monospace"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck="false"
              placeholder="type 'help', 'who is joshua' or click commands below..."
            />
          </form>
        </div>

        <div className="terminal-footer d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex flex-wrap align-items-center gap-1">
            <span className="text-secondary small me-1" style={{ fontSize: '0.75rem' }}>Commands:</span>
            {['help', 'who is joshua', 'projects', 'posynctify', 'oclear', 'uamesh', 'syncin', 'stack', 'clear'].map(cmd => (
              <button
                key={cmd}
                type="button"
                className={`btn btn-sm terminal-btn py-0 px-2 ${cmd === 'who is joshua' ? 'btn-outline-warning fw-bold text-warning' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleQuickCommand(cmd);
                }}
              >
                {cmd}
              </button>
            ))}
          </div>
          <span className="text-secondary small font-monospace d-none d-sm-inline" style={{ fontSize: '0.72rem' }}>
            Press Enter ↵
          </span>
        </div>
      </div>
    </div>
  );
}

export default HomeActions;
