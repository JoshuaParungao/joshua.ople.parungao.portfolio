import os
import json
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

# Color palette
COLOR_PRIMARY = RGBColor(15, 23, 42)      # Deep Navy #0F172A
COLOR_SECONDARY = RGBColor(30, 58, 138)   # Royal Navy #1E3A8A
COLOR_ACCENT = RGBColor(30, 64, 175)      # Blue Link #1E40AF
COLOR_MUTED = RGBColor(71, 85, 105)       # Slate Gray #475569
COLOR_DARK = RGBColor(30, 41, 59)         # Dark Charcoal #1E293B

def add_run(p, text, name="Calibri", size_pt=10.5, bold=False, italic=False, color=COLOR_DARK):
    run = p.add_run(text)
    run.font.name = name
    run.font.size = Pt(size_pt)
    run.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return run

def add_bottom_border(paragraph, color_hex="1A365D", sz="14"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), sz)
    bottom.set(qn('w:space'), '4')
    bottom.set(qn('w:color'), color_hex)
    pBdr.append(bottom)
    pPr.append(pBdr)

# Load endorsement data
with open('endorsements_summary.json', 'r', encoding='utf-8') as f:
    endorsements = json.load(f)

# Metadata for each company with tailored alignment
company_focus = {
    "A2K": {
        "full_name": "A2K Group",
        "salutation": "Dear Ms. Layson:",
        "recipient_lines": ["Ms. Evelyn Layson", "Human Resource Manager", "A2K Group"],
        "industry": "Business Process Solutions & Technology",
        "highlight": "software development, IT technical support, database systems, and graphic design",
        "tailored_pitch": "With proven expertise architecting full-stack cloud applications (React, Node.js, PostgreSQL) and deploying on-premise IT infrastructure, I am prepared to contribute effectively to A2K Group's software quality assurance, IT customer support, systems maintenance, and multimedia development workflows."
    },
    "AMERITEL": {
        "full_name": "Ameritel BPO Services",
        "salutation": "Dear Ms. Moreno:",
        "recipient_lines": ["Ms. Arjen Moreno", "CEO & President", "Ameritel BPO Services"],
        "industry": "Global Business Process Outsourcing & Contact Center",
        "highlight": "enterprise technical support, systems analysis, network stability, and IT customer operations",
        "tailored_pitch": "Having managed institutional IT infrastructure at the University of the Assumption OMISS and architected high-throughput operational software, I offer strong competencies in front-line technical helpdesk resolution, network cabling, operating system diagnostics, and real-time database administration to support Ameritel's 24/7 global operations."
    },
    "CDC": {
        "full_name": "Clark Development Corporation (CDC)",
        "salutation": "Dear Ms. Yusi:",
        "recipient_lines": ["Ms. Rachelle S. Yusi, DPA", "Manager, Human Resources Division", "Clark Development Corporation (CDC)", "Clark Freeport Zone, Pampanga"],
        "industry": "Freeport Administration, Institutional Governance & Public Infrastructure",
        "highlight": "institutional systems design, network security, database management, and administrative IT support",
        "tailored_pitch": "As a student apprentice at the University of the Assumption OMISS, I developed and deployed 'UA Mesh'—a campus-wide captive portal device registration system integrating Google Gemini Vision AI and pfSense firewall MAC authentication. My hands-on skills in computer hardware assembly, network structured cabling, and database optimization align directly with the enterprise governance standards of Clark Development Corporation."
    },
    "CIAC": {
        "full_name": "Clark International Airport Corporation (CIAC)",
        "salutation": "Dear Mr. Naguit:",
        "recipient_lines": ["Mr. Gerry A. Naguit", "Human Resource Manager", "Clark International Airport Corporation (CIAC)", "Clark Freeport Zone, Pampanga"],
        "industry": "Aviation Infrastructure, Logistics & Enterprise Airport Operations",
        "highlight": "mission-critical network administration, cybersecurity compliance, database architecture, and IT systems reliability",
        "tailored_pitch": "Given the mission-critical nature of international airport operations where zero system downtime is required, my background in architecting offline-first desktop LAN suites (MedC) with SQLite WAL concurrency, automated cryptographic verification (DSA SHA-256), and Cisco CCNA network fundamentals prepares me to support CIAC's IT department with diligence and technical precision."
    },
    "CICTO CSFP": {
        "full_name": "City Information and Communications Technology Office (CICTO) — City of San Fernando, Pampanga",
        "salutation": "Honorable Mayor Caluag and Mr. Angeles:",
        "recipient_lines": ["Hon. Vilma B. Caluag", "City Mayor", "Thru: Mr. Gian Carlo Angeles", "Human Resources Management Officer", "City Information and Communications Technology Office (CICTO)", "City of San Fernando, Pampanga"],
        "industry": "Local Government Digital Transformation & Public Sector ICT",
        "highlight": "public sector digitization, e-governance applications, IT hardware maintenance, and campus network support",
        "tailored_pitch": "As a passionate Fernandino and graduating BSIT student with consistent collegiate honors (3x President's Lister, 1x Dean's Lister), I am deeply eager to serve my home city. Having engineered production cloud ERPs, automated institutional attendance portals, and provided hands-on PC/printer hardware servicing across university administrative offices, I am eager to apply my technical proficiencies in software development and municipal IT support to advance San Fernando's e-governance initiatives."
    },
    "CLARK OUTSOURCING": {
        "full_name": "Clark Outsourcing",
        "salutation": "Dear Ms. Sampana:",
        "recipient_lines": ["Ms. Kim Aira Sampana", "Recruitment Sourcing Supervisor", "Clark Outsourcing", "Clark Freeport Zone, Pampanga"],
        "industry": "Offshore Staffing, Technology Outsourcing & BPO",
        "highlight": "full-stack web development, client technical helpdesk, and database maintenance",
        "tailored_pitch": "With full-stack production deployment experience in React 18/19, Tailwind CSS, Express.js, and PostgreSQL, coupled with strong troubleshooting capabilities in computer hardware and network configurations, I am well-equipped to support Clark Outsourcing's offshore IT teams and international client requirements."
    },
    "CLOUDSTAFF": {
        "full_name": "Cloudstaff Philippines, Inc.",
        "salutation": "Dear Sir Santiago:",
        "recipient_lines": ["Mr. Renzo Carlo Santiago", "Talent Programs and Partnerships Officer", "Cloudstaff Philippines, Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "Global Remote Workforce & Enterprise Software Technology",
        "highlight": "modern web engineering (React, Node.js, TypeScript), cloud computing, and DevOps workflows",
        "tailored_pitch": "Recognizing Cloudstaff as an industry leader in modern tech solutions and developer-first culture, I bring hands-on experience building production Cloud ERPs (Arunafeltz) with Prisma ORM ACID transactions, AWS Academy Cloud Foundations training, Pearson VUE Database certifications, and a championship record in University IT Quiz programming challenges."
    },
    "HANN": {
        "full_name": "HANN Philippines, Inc.",
        "salutation": "Dear Ms. Yapan:",
        "recipient_lines": ["Ms. Sophia Jael S. Yapan", "Learning and Development Assistant", "Human Resources Department", "HANN Philippines, Inc. / Hann Resorts", "Clark Freeport Zone, Pampanga"],
        "industry": "Luxury Hospitality, Casino Gaming & Integrated Resort Operations",
        "highlight": "hospitality IT systems, point-of-sale infrastructure, network diagnostics, and rapid hardware support",
        "tailored_pitch": "Having engineered production Point-of-Sale (POS) and inventory systems featuring real-time cashiering, serialized asset tracking, and thermal receipt printing, I understand the vital importance of flawless IT performance in high-volume, luxury customer-facing environments such as Hann Resorts."
    },
    "ORIGO": {
        "full_name": "Origo BPO",
        "salutation": "Dear Ms. Deraco:",
        "recipient_lines": ["Ms. Stresa Deraco", "Executive Assistant", "Origo BPO", "Pampanga"],
        "industry": "Offshore Business Solutions & Technology Services",
        "highlight": "web applications, IT technical support, data encoding, and software quality assurance",
        "tailored_pitch": "My comprehensive background in developing RESTful web applications, implementing strict role-based access control (RBAC), and diagnosing workstation hardware and network issues will allow me to seamlessly assist Origo BPO's technical operations and client deliverables."
    },
    "PABACUS": {
        "full_name": "Pabacus Technology",
        "salutation": "Dear Sir Cuison:",
        "recipient_lines": ["Mr. Joy Cuison", "CEO & Founder", "Pabacus Technology"],
        "industry": "Software Innovation, Web Applications & Emerging Technology",
        "highlight": "full-stack programming, algorithm design, system architecture, and API integration",
        "tailored_pitch": "As a builder who has taken projects from conception to live cloud deployment (including React 19, Tailwind CSS, Prisma ORM, and IndexedDB offline caching), I admire Pabacus Technology's innovative software focus and would love to contribute directly to your development team's codebase, feature implementation, and code reviews."
    },
    "PBO OUTSOURCING": {
        "full_name": "PBO Global (PBO Outsourcing)",
        "salutation": "Dear Ms. Calilung:",
        "recipient_lines": ["Ms. Grace Keila Calilung", "HR Manager", "PBO Global", "Clark Freeport Zone, Pampanga"],
        "industry": "International Business Process Outsourcing & Professional Services",
        "highlight": "systems administration, data integrity, IT technical support, and process automation",
        "tailored_pitch": "Holding Pearson VUE industry certifications in Cybersecurity and Relational Databases, combined with hands-on practice resolving OS bottlenecks, structured Cat6 cabling, and printer fleet management at OMISS, I am prepared to ensure reliable IT support and data accuracy for PBO Global."
    },
    "PROFITMASTER BPO": {
        "full_name": "Profitmaster BPO, Inc.",
        "salutation": "Dear Ms. Santos:",
        "recipient_lines": ["Ms. Rowenalen R. Santos", "HR Assistant", "Profitmaster BPO, Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "BPO, Accounting Support & Business IT Services",
        "highlight": "financial transaction ledgers, database queries, IT helpdesk, and computer diagnostics",
        "tailored_pitch": "My experience engineering complex accounting and inventory ledgers—such as accounts receivable financing formulas, split-payment registers, and batch FIFO tracking—combined with solid workstation support skills, positions me to deliver immediate value to Profitmaster BPO's technical operations."
    },
    "REMOTE EMPLOYEE": {
        "full_name": "Remote Employee",
        "salutation": "Dear Ms. Naguit:",
        "recipient_lines": ["Ms. Dana Lois Bondoc Naguit", "Head, Recruitment Team", "Remote Employee", "Clark Freeport Zone, Pampanga"],
        "industry": "Global Staffing, Offshore Virtual Teams & IT Solutions",
        "highlight": "remote systems administration, web development, cloud tools, and technical customer service",
        "tailored_pitch": "Having collaborated on cross-platform distributed systems (Electron desktop suites, mobile apps, cloud ERPs) and maintained multi-user network portals, I possess the technical agility, autonomous problem-solving mindset, and communication skills required for Remote Employee's fast-paced tech environment."
    },
    "SCRUBBED": {
        "full_name": "Scrubbed.Net Global Services Inc.",
        "salutation": "Dear Mr. Caylao:",
        "recipient_lines": ["Mr. Kheldrix Kheyl Caylao", "HR Manager", "Scrubbed.Net Global Services Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "Global Financial & Accounting Professional Services",
        "highlight": "data security, relational databases, auditing workflows, and enterprise IT support",
        "tailored_pitch": "Given Scrubbed's global reputation in financial advisory and audit support, my CertNexus/Pearson VUE Cybersecurity accreditation, Pearson VUE Database Certification, and experience architecting ACID-compliant transaction databases ensure that I adhere to the highest standards of confidentiality, data integrity, and workstation security."
    },
    "SHORE 360": {
        "full_name": "Shore360 Inc.",
        "salutation": "Dear Ms. Baniaga:",
        "recipient_lines": ["Ms. Rosely Baniaga", "Recruitment Coordinator", "Shore360 Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "Offshore Enterprise Solutions & Dynamic Workforce Operations",
        "highlight": "IT support helpdesk, software quality assurance, network maintenance, and multimedia graphics",
        "tailored_pitch": "With a dual skillset spanning full-stack software development and practical IT technician services (diagnosing motherboards, setting up CCTV surveillance, configuring network switches, and servicing office printers), I offer versatile support for Shore360's growing operations."
    },
    "SORT": {
        "full_name": "SORT Outsourcing Solutions Inc.",
        "salutation": "Dear Mr. Cabrera:",
        "recipient_lines": ["Mr. Rolando Cabrera", "HR Administration Staff", "SORT Outsourcing Solutions Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "BPO Operations, Data Services & Technical Support",
        "highlight": "data encoding accuracy, system troubleshooting, hardware diagnostics, and IT research",
        "tailored_pitch": "I bring a rigorous academic record (3x President's Lister, 1x Dean's Lister) along with extensive hands-on experience in computer diagnostics, network cabling, and software development, ready to support SORT Outsourcing Solutions with dedication and high attention to detail."
    },
    "TORO CLOUD": {
        "full_name": "Toro Cloud",
        "salutation": "Dear Ms. Diaz:",
        "recipient_lines": ["Ms. Camille Ann T. Diaz", "HR Manager", "Toro Cloud", "Clark Freeport Zone, Pampanga"],
        "industry": "Cloud Integration, API Management & Enterprise Software Platforms",
        "highlight": "cloud architecture, RESTful API engineering, modern JavaScript frameworks, and database schema design",
        "tailored_pitch": "As an aspiring systems architect with AWS Academy Cloud Foundations training, Pearson VUE Database certification, and extensive experience writing REST APIs with Node.js, Express, and PostgreSQL, Toro Cloud's integration and API platform represents the ideal environment for me to contribute and expand my software engineering capabilities."
    },
    "TWIST RESOURCES": {
        "full_name": "TwistResources, Inc.",
        "salutation": "Dear Ms. Munoz:",
        "recipient_lines": ["Ms. Ma. Fatima Gail Y. Munoz", "Recruitment Associate", "TwistResources, Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "Custom Software Engineering, Web & Mobile Application Development",
        "highlight": "full-stack development (React, React Native, Node.js), UI/UX implementation, and software QA",
        "tailored_pitch": "TwistResources' reputation for delivering world-class bespoke software strongly aligns with my development portfolio. Having engineered multi-branch cloud ERPs, cross-platform mobile attendance apps with Expo, and offline-first desktop systems with Electron and SQLite, I am excited to contribute clean, maintainable code to your development and QA pipelines."
    },
    "YOKOHAMA": {
        "full_name": "YOKOHAMA Tire Philippines, Inc.",
        "salutation": "Dear Ms. Reyes:",
        "recipient_lines": ["Ms. Chlowiey Margarette A. Reyes", "HR Staff - Talent Acquisition", "YOKOHAMA Tire Philippines, Inc.", "Clark Freeport Zone, Pampanga"],
        "industry": "Global Industrial Manufacturing & Supply Chain Operations",
        "highlight": "industrial IT support, inventory systems, LAN network maintenance, and manufacturing IT operations",
        "tailored_pitch": "Having architected serialized inventory control platforms (tracking items from purchase orders to sales) and supported enterprise LAN infrastructure with switch configurations and structured cabling, I am eager to apply my technical and hardware skills within Yokohama Tire Philippines' manufacturing and administrative IT environments."
    }
}

os.makedirs('cover_letters', exist_ok=True)

# Generate individual DOCX files
for item in endorsements:
    code = item['code']
    info = company_focus.get(code)
    if not info:
        print(f"Skipping unknown code: {code}")
        continue
    
    doc = docx.Document()
    sec = doc.sections[0]
    sec.top_margin = Inches(0.6)
    sec.bottom_margin = Inches(0.6)
    sec.left_margin = Inches(0.7)
    sec.right_margin = Inches(0.7)
    
    # Header Letterhead
    p_name = doc.add_paragraph()
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    add_run(p_name, "JOSHUA O. PARUNGAO", size_pt=18, bold=True, color=COLOR_PRIMARY)
    
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(3)
    add_run(p_title, "Full-Stack Software Developer | Enterprise Systems Architect | IT Support Specialist", size_pt=10, bold=True, color=COLOR_SECONDARY)
    
    p_meta = doc.add_paragraph()
    p_meta.paragraph_format.space_before = Pt(0)
    p_meta.paragraph_format.space_after = Pt(6)
    add_run(p_meta, "Pampanga, Philippines • 0961-038-8378 / 0905-221-7707 / 0963-309-8692 • ", size_pt=9, color=COLOR_MUTED)
    add_run(p_meta, "davensitsolutions@gmail.com\n", size_pt=9, bold=True, color=COLOR_ACCENT)
    add_run(p_meta, "Credly Transcript: credly.com/users/joshua-parungao.ople • Portfolio: joshua-parungao.github.io", size_pt=9, color=COLOR_MUTED)
    
    # Divider line
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(0)
    p_div.paragraph_format.space_after = Pt(12)
    add_bottom_border(p_div, color_hex="1A365D", sz="12")
    
    # Date
    p_date = doc.add_paragraph()
    p_date.paragraph_format.space_before = Pt(4)
    p_date.paragraph_format.space_after = Pt(10)
    add_run(p_date, "November 6, 2026", size_pt=10, bold=True, color=COLOR_PRIMARY)
    
    # Recipient
    p_rec = doc.add_paragraph()
    p_rec.paragraph_format.space_before = Pt(0)
    p_rec.paragraph_format.space_after = Pt(12)
    p_rec.paragraph_format.line_spacing = 1.15
    for idx, line in enumerate(info['recipient_lines']):
        add_run(p_rec, line + ("\n" if idx < len(info['recipient_lines']) - 1 else ""), size_pt=10, bold=(idx == 0 or idx == len(info['recipient_lines']) - 1), color=COLOR_PRIMARY)
        
    # Salutation
    p_sal = doc.add_paragraph()
    p_sal.paragraph_format.space_before = Pt(4)
    p_sal.paragraph_format.space_after = Pt(8)
    add_run(p_sal, info['salutation'], size_pt=10.5, bold=True, color=COLOR_PRIMARY)
    
    # Body Paragraph 1: Intent & Endorsement Context
    p1 = doc.add_paragraph()
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(8)
    p1.paragraph_format.line_spacing = 1.2
    add_run(p1, "I am writing to formally express my strong interest in completing my ", color=COLOR_DARK)
    add_run(p1, "On-the-Job Training (OJT) Practicum", bold=True, color=COLOR_PRIMARY)
    add_run(p1, f" within the Information Technology department of ", color=COLOR_DARK)
    add_run(p1, info['full_name'], bold=True, color=COLOR_PRIMARY)
    add_run(p1, f". In formal alignment with the official endorsement letter issued by ", color=COLOR_DARK)
    add_run(p1, "Ms. Maribeth G. Rivera", bold=True, color=COLOR_PRIMARY)
    add_run(p1, ", OJT Coordinator of the College of Information Technology at the ", color=COLOR_DARK)
    add_run(p1, "University of the Assumption (UA)", bold=True, color=COLOR_PRIMARY)
    add_run(p1, ", I am enthusiastically applying to fulfill my required curriculum duration of ", color=COLOR_DARK)
    add_run(p1, "486 hours", bold=True, color=COLOR_PRIMARY)
    add_run(p1, f" as an active and disciplined contributor to your organization.", color=COLOR_DARK)

    # Body Paragraph 2: Tailored Pitch & Alignment with Company Focus
    p2 = doc.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(8)
    p2.paragraph_format.line_spacing = 1.2
    add_run(p2, info['tailored_pitch'], color=COLOR_DARK)

    # Body Paragraph 3: Academic distinction & Technical Competencies
    p3 = doc.add_paragraph()
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(8)
    p3.paragraph_format.line_spacing = 1.2
    add_run(p3, "Throughout my collegiate tenure at the University of the Assumption, I have consistently maintained high academic standing as a ", color=COLOR_DARK)
    add_run(p3, "3-time President's Lister (PL)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", ", color=COLOR_DARK)
    add_run(p3, "1-time Dean's Lister (DL)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", and ", color=COLOR_DARK)
    add_run(p3, "University IT Quiz Bee Champion", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ". My technical foundations are validated by accredited industry certifications, including ", color=COLOR_DARK)
    add_run(p3, "IT Specialist - Databases (Pearson VUE)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", ", color=COLOR_DARK)
    add_run(p3, "IT Specialist - Cybersecurity (CertNexus / Pearson VUE)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", ", color=COLOR_DARK)
    add_run(p3, "Cisco CCNA (Introduction to Networks)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", and ", color=COLOR_DARK)
    add_run(p3, "AWS Academy Graduate - Cloud Foundations", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ". In addition, my practical work as an apprentice at the University OMISS has instilled in me a disciplined, service-oriented work ethic, strict adherence to office decorum, and the ability to solve urgent hardware and software challenges with autonomy.", color=COLOR_DARK)

    # Body Paragraph 4: Commitment & Interview Request
    p4 = doc.add_paragraph()
    p4.paragraph_format.space_before = Pt(0)
    p4.paragraph_format.space_after = Pt(14)
    p4.paragraph_format.line_spacing = 1.2
    add_run(p4, "I am fully prepared to undergo your training program, strictly abide by all company policies, protocols, and confidentiality standards, and exceed expectations in every assigned task. I welcome the opportunity to discuss my qualifications, technical projects, and training alignment in an interview at your earliest convenience.", color=COLOR_DARK)

    # Sign-off
    p_close = doc.add_paragraph()
    p_close.paragraph_format.space_before = Pt(4)
    p_close.paragraph_format.space_after = Pt(28)
    add_run(p_close, "Respectfully yours,\n\n\n", size_pt=10.5, color=COLOR_DARK)
    add_run(p_close, "JOSHUA O. PARUNGAO", size_pt=11, bold=True, color=COLOR_PRIMARY)
    
    p_subclose = doc.add_paragraph()
    p_subclose.paragraph_format.space_before = Pt(0)
    p_subclose.paragraph_format.space_after = Pt(0)
    add_run(p_subclose, "BS Information Technology (Graduating Student)\nUniversity of the Assumption — College of Information Technology\nContact: 0961-038-8378 | davensitsolutions@gmail.com", size_pt=9.5, italic=True, color=COLOR_MUTED)

    # Attached Enclosure note
    p_enc = doc.add_paragraph()
    p_enc.paragraph_format.space_before = Pt(14)
    p_enc.paragraph_format.space_after = Pt(0)
    add_run(p_enc, "Enclosures: Official Endorsement Letter (UA-CIT), Professional Resume, Curriculum Vitae, Credly Transcripts", size_pt=9, bold=True, color=COLOR_MUTED)

    # Save
    out_file = f"cover_letters/Cover_Letter_{code.replace(' ', '_')}.docx"
    doc.save(out_file)

print("Generated 19 individual cover letter DOCX files in 'cover_letters/'.")

# Also generate one master compilation DOCX with page breaks
master_doc = docx.Document()
sec = master_doc.sections[0]
sec.top_margin = Inches(0.6)
sec.bottom_margin = Inches(0.6)
sec.left_margin = Inches(0.7)
sec.right_margin = Inches(0.7)

for idx, item in enumerate(endorsements):
    code = item['code']
    info = company_focus.get(code)
    if not info:
        continue
    if idx > 0:
        master_doc.add_page_break()
    
    # Letterhead
    p_name = master_doc.add_paragraph()
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    add_run(p_name, "JOSHUA O. PARUNGAO", size_pt=18, bold=True, color=COLOR_PRIMARY)
    
    p_title = master_doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(3)
    add_run(p_title, "Full-Stack Software Developer | Enterprise Systems Architect | IT Support Specialist", size_pt=10, bold=True, color=COLOR_SECONDARY)
    
    p_meta = master_doc.add_paragraph()
    p_meta.paragraph_format.space_before = Pt(0)
    p_meta.paragraph_format.space_after = Pt(6)
    add_run(p_meta, "Pampanga, Philippines • 0961-038-8378 / 0905-221-7707 / 0963-309-8692 • ", size_pt=9, color=COLOR_MUTED)
    add_run(p_meta, "davensitsolutions@gmail.com\n", size_pt=9, bold=True, color=COLOR_ACCENT)
    add_run(p_meta, "Credly Transcript: credly.com/users/joshua-parungao.ople • Portfolio: joshua-parungao.github.io", size_pt=9, color=COLOR_MUTED)
    
    # Divider line
    p_div = master_doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(0)
    p_div.paragraph_format.space_after = Pt(12)
    add_bottom_border(p_div, color_hex="1A365D", sz="12")
    
    # Date
    p_date = master_doc.add_paragraph()
    p_date.paragraph_format.space_before = Pt(4)
    p_date.paragraph_format.space_after = Pt(10)
    add_run(p_date, "November 6, 2026", size_pt=10, bold=True, color=COLOR_PRIMARY)
    
    # Recipient
    p_rec = master_doc.add_paragraph()
    p_rec.paragraph_format.space_before = Pt(0)
    p_rec.paragraph_format.space_after = Pt(12)
    p_rec.paragraph_format.line_spacing = 1.15
    for r_idx, line in enumerate(info['recipient_lines']):
        add_run(p_rec, line + ("\n" if r_idx < len(info['recipient_lines']) - 1 else ""), size_pt=10, bold=(r_idx == 0 or r_idx == len(info['recipient_lines']) - 1), color=COLOR_PRIMARY)
        
    # Salutation
    p_sal = master_doc.add_paragraph()
    p_sal.paragraph_format.space_before = Pt(4)
    p_sal.paragraph_format.space_after = Pt(8)
    add_run(p_sal, info['salutation'], size_pt=10.5, bold=True, color=COLOR_PRIMARY)
    
    # Body 1
    p1 = master_doc.add_paragraph()
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(8)
    p1.paragraph_format.line_spacing = 1.2
    add_run(p1, "I am writing to formally express my strong interest in completing my ", color=COLOR_DARK)
    add_run(p1, "On-the-Job Training (OJT) Practicum", bold=True, color=COLOR_PRIMARY)
    add_run(p1, f" within the Information Technology department of ", color=COLOR_DARK)
    add_run(p1, info['full_name'], bold=True, color=COLOR_PRIMARY)
    add_run(p1, f". In formal alignment with the official endorsement letter issued by ", color=COLOR_DARK)
    add_run(p1, "Ms. Maribeth G. Rivera", bold=True, color=COLOR_PRIMARY)
    add_run(p1, ", OJT Coordinator of the College of Information Technology at the ", color=COLOR_DARK)
    add_run(p1, "University of the Assumption (UA)", bold=True, color=COLOR_PRIMARY)
    add_run(p1, ", I am enthusiastically applying to fulfill my required curriculum duration of ", color=COLOR_DARK)
    add_run(p1, "486 hours", bold=True, color=COLOR_PRIMARY)
    add_run(p1, f" as an active and disciplined contributor to your organization.", color=COLOR_DARK)

    # Body 2
    p2 = master_doc.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(8)
    p2.paragraph_format.line_spacing = 1.2
    add_run(p2, info['tailored_pitch'], color=COLOR_DARK)

    # Body 3
    p3 = master_doc.add_paragraph()
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(8)
    p3.paragraph_format.line_spacing = 1.2
    add_run(p3, "Throughout my collegiate tenure at the University of the Assumption, I have consistently maintained high academic standing as a ", color=COLOR_DARK)
    add_run(p3, "3-time President's Lister (PL)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", ", color=COLOR_DARK)
    add_run(p3, "1-time Dean's Lister (DL)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", and ", color=COLOR_DARK)
    add_run(p3, "University IT Quiz Bee Champion", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ". My technical foundations are validated by accredited industry certifications, including ", color=COLOR_DARK)
    add_run(p3, "IT Specialist - Databases (Pearson VUE)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", ", color=COLOR_DARK)
    add_run(p3, "IT Specialist - Cybersecurity (CertNexus / Pearson VUE)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", ", color=COLOR_DARK)
    add_run(p3, "Cisco CCNA (Introduction to Networks)", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ", and ", color=COLOR_DARK)
    add_run(p3, "AWS Academy Graduate - Cloud Foundations", bold=True, color=COLOR_PRIMARY)
    add_run(p3, ". In addition, my practical work as an apprentice at the University OMISS has instilled in me a disciplined, service-oriented work ethic, strict adherence to office decorum, and the ability to solve urgent hardware and software challenges with autonomy.", color=COLOR_DARK)

    # Body 4
    p4 = master_doc.add_paragraph()
    p4.paragraph_format.space_before = Pt(0)
    p4.paragraph_format.space_after = Pt(14)
    p4.paragraph_format.line_spacing = 1.2
    add_run(p4, "I am fully prepared to undergo your training program, strictly abide by all company policies, protocols, and confidentiality standards, and exceed expectations in every assigned task. I welcome the opportunity to discuss my qualifications, technical projects, and training alignment in an interview at your earliest convenience.", color=COLOR_DARK)

    # Sign-off
    p_close = master_doc.add_paragraph()
    p_close.paragraph_format.space_before = Pt(4)
    p_close.paragraph_format.space_after = Pt(28)
    add_run(p_close, "Respectfully yours,\n\n\n", size_pt=10.5, color=COLOR_DARK)
    add_run(p_close, "JOSHUA O. PARUNGAO", size_pt=11, bold=True, color=COLOR_PRIMARY)
    
    p_subclose = master_doc.add_paragraph()
    p_subclose.paragraph_format.space_before = Pt(0)
    p_subclose.paragraph_format.space_after = Pt(0)
    add_run(p_subclose, "BS Information Technology (Graduating Student)\nUniversity of the Assumption — College of Information Technology\nContact: 0961-038-8378 | davensitsolutions@gmail.com", size_pt=9.5, italic=True, color=COLOR_MUTED)

    # Attached Enclosure note
    p_enc = master_doc.add_paragraph()
    p_enc.paragraph_format.space_before = Pt(14)
    p_enc.paragraph_format.space_after = Pt(0)
    add_run(p_enc, "Enclosures: Official Endorsement Letter (UA-CIT), Professional Resume, Curriculum Vitae, Credly Transcripts", size_pt=9, bold=True, color=COLOR_MUTED)

# Save Master compilation
master_doc.save("cover_letters/ALL_19_COVER_LETTERS_COMPILATION.docx")
master_doc.save("public/ALL_19_COVER_LETTERS_COMPILATION.docx")
print("Saved master compilation DOCX: 'cover_letters/ALL_19_COVER_LETTERS_COMPILATION.docx'.")
