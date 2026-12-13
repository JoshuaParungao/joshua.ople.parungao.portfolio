export const portfolioConfig = {
  author: {
    name: 'Joshua Parungao',
    title: 'Freelance Full-Stack Software Developer & Custom Systems Architect',
    bio: 'Independent freelance developer who builds any custom system from scratch to deployment — Web Apps, Mobile Apps, Desktop Software, Cloud ERPs, POS, Inventory, Booking Portals, and AI Automation — backed by hands-on IT support & infrastructure expertise.',
    extendedBio: 'I am a Freelance Full-Stack Software Developer, Custom Systems Architect, and IT Support Specialist who studied Bachelor of Science in Information Technology (BSIT) at the University of the Assumption. I develop any custom software or enterprise system from scratch to deployment — including HRIS & Payroll, Accounting & Billing Systems, Multi-Branch POS & Inventory ERPs, CRM, Clinic & Booking Portals, School/LMS Platforms, Logistics, E-Commerce, Mobile Apps, Offline-First Desktop Suites, and AI/API Automation (React, React Native, Electron, Node.js, Python/Django, PostgreSQL, Prisma) — complemented by hands-on IT expertise in computer & laptop hardware diagnostics, LAN administration, CCTV deployment, printer maintenance, and 5+ years of creative multimedia leadership.',
    location: 'Pampanga, Philippines',
    phones: ['0961-038-8378', '0905-221-7707', '0963-309-8692'],
    email: 'davensitsolutions@gmail.com',
    education: {
      institution: 'University of the Assumption',
      degree: 'Bachelor of Science in Information Technology (BSIT)',
      status: 'BSIT Program',
      honors: [
        "President's Lister (PL) — 1st Year 1st Sem (SNC)",
        "President's Lister (PL) — 2nd Year 1st Sem (UA)",
        "President's Lister (PL) — 2nd Year 2nd Sem (UA)",
        "Dean's Lister (DL) — 3rd Year 1st Sem (UA)"
      ],
      description: 'Studied Bachelor of Science in Information Technology (BSIT) at the University of the Assumption with consistent academic honors (3x President\'s Lister, 1x Dean\'s Lister), building strong proficiencies in enterprise software engineering, distributed computer networking, relational database engineering, and IT systems operations.'
    },
    experience: {
      title: 'Freelance Full-Stack Developer, Custom Systems Builder & IT Specialist',
      duration: 'Active 2024 – Present (5+ Years Creative & Tech)',
      description: 'Independent freelance developer building production web, mobile, and desktop software systems for commercial clients, alongside institutional IT systems deployment at UA OMISS, computer/laptop repairs, CCTV & printer maintenance, and creative multimedia leadership.'
    }
  },
  flagships: {
    posynctify: {
      title: 'POSynctify — Cloud Point of Sale & Universal Business Management Platform',
      subtitle: 'Universal Business Architecture • Cloud & Offline-First POS',
      stack: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'IndexedDB', 'PayMongo QR Ph', 'Docker', 'Coolify'],
      description: 'Next-generation Point of Sale and Business Management System engineered for modern retail, wholesale, and technical service repair enterprises. Features an offline-first IndexedDB auto-sync engine, PayMongo national QR Ph digital payments, automated warranty e-receipt dispatch via SMTP, double-entry customer AR ledger with configurable financing interest rates (3–24 mos), granular Six-Layer financial profitability reports, and strict employee role governance.'
    },
    arunafeltz: {
      title: 'Arunafeltz — Enterprise Multi-Branch Cloud POS, Inventory & Service ERP',
      subtitle: 'Production Client System • Multi-Branch Cloud POS',
      stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL'],
      description: 'Full-stack production ERP engineered for Arunafeltz Computer Parts & Accessories across San Fernando and Mabalacat branches. Features strict serialized inventory tracking from PO receiving to POS sale, 5-tier role-based access control, real-time cashiering, technician job order management, automated commission calculators, and quotation conversions.'
    },
    medc: {
      title: 'MedC — Enterprise LAN-Based Drugstore POS, Expiry Tracking & Inventory ERP',
      subtitle: 'On-Premise Production • 3-App Desktop LAN Suite',
      stack: ['Electron', 'React 18', 'Vite', 'Express', 'SQLite WAL', 'NSIS Installers'],
      description: 'Mission-critical, offline-first desktop POS and pharmacy management suite engineered for high-volume retail drugstores and medical supply enterprises. Architected as a 3-tier distributed LAN ecosystem (MEDC.S Server Controller, MEDC.CSM Cashier, and MEDC.SASM Store Admin) communicating across on-premise workstations with zero internet lag. Features dynamic PCS/BOX unit matrix, Batch FIFO expiry tracking, 1-click expired disposal, and high-concurrency SQLite WAL engine.'
    },
    syncin: {
      title: 'Sync In — Cross-Platform Smart Attendance & Cryptographic Session Ecosystem',
      subtitle: 'Active Institutional Production • University of the Assumption',
      stack: ['React Native', 'Expo', 'Electron', 'React 19', 'Vite', 'TypeScript', 'Django REST Framework', 'Python', 'DSA SHA-256 Signatures', 'Dynamic Interval QR', 'SafeStorage'],
      description: 'Active production attendance management ecosystem deployed at the University of the Assumption (UA), actively utilized for institutional events and official sessions by the Department of Information Technology (IT Department). Features a mathematically tamper-proof architecture backed by DSA (Digital Signature Algorithm with SHA-256) cryptographic payload signing and rolling, server-enforced Dynamic Interval QR rotation (preventing replay attacks, screenshot forwarding, and attendance proxying). Spearheaded the React Native mobile scanner app and Electron desktop LAN kiosk client.'
    },
    uamesh: {
      title: 'UA Mesh — Campus Network Device Authorization Portal & AI MAC Validator',
      subtitle: 'Active Institutional Production • University of the Assumption (OMISS)',
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express 5', 'Prisma ORM', 'PostgreSQL', 'Google Gemini 2.5 Flash', 'Google OAuth 2.0', 'Vercel', 'Render', 'pfSense Captive Portal'],
      description: 'Mission-critical campus network device authorization and captive portal access management ecosystem engineered for the University of the Assumption (OMISS - Office of the Management Information Systems and Services). Eliminates human typographical errors and unauthorized network abuse through multimodal Google Gemini Vision AI that automatically extracts and validates physical hardware Wi-Fi MAC addresses and student/employee IDs from screenshots. Features RFC 7042 bitwise randomized MAC detection, strict academic semester registration lifecycles, an enforceable one-time student device replacement limit policy with mandatory reason logging, multi-device faculty quotas, and a high-efficiency administrative portal with instant single-click clipboard exports formatted for pfSense captive portal allowed MAC list synchronization.'
    },
    oclear: {
      title: "O'Clear Dental Clinic — Enterprise Practice Management, POS, Inventory & Patient Portal Ecosystem",
      subtitle: 'In Active Development • Integrated Dental Practice ERP',
      stack: ['Node.js', 'REST API', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'PayMongo Payments', 'Semaphore SMS Gateway', 'Resend Email API', 'Docker', 'PWA'],
      description: "Comprehensive, full-stack dental practice management platform and patient-facing web ecosystem engineered for O'Clear Dental Clinic. Bridges client engagement and back-office clinic administration by uniting an online appointment scheduling portal with automated SMS/Email reminders, Electronic Health Records (EHR) with patient treatment monitoring, Point of Sale (POS) cashiering with integrated digital payments, dental supply inventory tracking, and full administrative file maintenance."
    }
  },
  tools: [
    { name: 'React.js', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg' },
    { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Electron', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg' },
    { name: 'Node.js', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
    { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
    { name: 'Vite', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg' },
    { name: 'Tailwind CSS', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg' },
    { name: 'PostgreSQL', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg' },
    { name: 'Prisma ORM', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg' },
    { name: 'MySQL', icon: '/src/assets/images/logos/MYSQL.png' },
    { name: 'JavaScript', icon: '/src/assets/images/logos/JS.png' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'HTML5', icon: 'https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg' },
    { name: 'CSS3', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg' },
    { name: 'Bootstrap', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
    { name: 'VS Code', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg' },
    { name: 'Figma', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
    { name: 'Photoshop', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg' },
    { name: 'Illustrator', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg' },
    { name: 'Lightroom', icon: '/src/assets/images/logos/LR.png' },
    { name: 'Premiere Pro', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg' },
    { name: 'CorelDRAW', icon: '/src/assets/images/logos/COREL.png' },
    { name: 'MS Excel', icon: '/src/assets/images/logos/EXCEL.png' },
    { name: 'MS Word', icon: '/src/assets/images/logos/WORD.png' }
  ]
};
