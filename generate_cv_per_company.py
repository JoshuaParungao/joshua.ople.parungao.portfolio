import os
import json
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

COLOR_PRIMARY = RGBColor(15, 23, 42)      # Deep Navy #0F172A
COLOR_SECONDARY = RGBColor(30, 58, 138)   # Royal Navy #1E3A8A
COLOR_ACCENT = RGBColor(30, 64, 175)      # Blue Link #1E40AF
COLOR_MUTED = RGBColor(71, 85, 105)       # Slate Gray #475569
COLOR_DARK = RGBColor(30, 41, 59)         # Dark Charcoal #1E293B

def add_run(p, text, name="Calibri", size_pt=10, bold=False, italic=False, color=COLOR_DARK):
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

def remove_table_borders(table):
    tblPr = table._tbl.tblPr
    tblBorders = OxmlElement('w:tblBorders')
    for b_name in ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']:
        b = OxmlElement(f'w:{b_name}')
        b.set(qn('w:val'), 'none')
        tblBorders.append(b)
    tblPr.append(tblBorders)

def set_cell_margins(cell, top=60, bottom=60, left=100, right=100):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m_name, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{m_name}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def set_cell_border(cell, color_hex="CBD5E1", sz="6"):
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = OxmlElement('w:tcBorders')
    for b_name in ['top', 'left', 'bottom', 'right']:
        b = OxmlElement(f'w:{b_name}')
        b.set(qn('w:val'), 'single')
        b.set(qn('w:sz'), sz)
        b.set(qn('w:color'), color_hex)
        tcBorders.append(b)
    tcPr.append(tcBorders)

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill_hex)
    tcPr.append(shd)

def add_heading(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    add_run(p, text.upper(), name="Calibri", size_pt=11.5, bold=True, color=COLOR_PRIMARY)
    add_bottom_border(p, color_hex="CBD5E1", sz="10")
    return p

def add_entry_header(doc, title_left, date_right, subtitle_left, location_right):
    table = doc.add_table(rows=2, cols=2)
    remove_table_borders(table)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    
    col_widths = [Inches(5.2), Inches(2.1)]
    for row in table.rows:
        for idx, width in enumerate(col_widths):
            row.cells[idx].width = width

    p0 = table.rows[0].cells[0].paragraphs[0]
    p0.paragraph_format.space_before = Pt(3)
    p0.paragraph_format.space_after = Pt(1)
    add_run(p0, title_left, name="Calibri", size_pt=10.2, bold=True, color=COLOR_PRIMARY)

    p1 = table.rows[0].cells[1].paragraphs[0]
    p1.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p1.paragraph_format.space_before = Pt(3)
    p1.paragraph_format.space_after = Pt(1)
    add_run(p1, date_right, name="Calibri", size_pt=9.5, bold=True, color=COLOR_SECONDARY)

    p2 = table.rows[1].cells[0].paragraphs[0]
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(2)
    add_run(p2, subtitle_left, name="Calibri", size_pt=9.3, italic=True, color=COLOR_MUTED)

    p3 = table.rows[1].cells[1].paragraphs[0]
    p3.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(2)
    add_run(p3, location_right, name="Calibri", size_pt=9.2, italic=True, color=COLOR_MUTED)

def add_bullet(doc, strong_prefix, text):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.15
    if strong_prefix:
        add_run(p, strong_prefix + " ", name="Calibri", size_pt=9.3, bold=True, color=COLOR_PRIMARY)
    add_run(p, text, name="Calibri", size_pt=9.3, color=COLOR_DARK)
    return p

# 19 Companies mapped with exact recipient details from endorsement letters
companies = [
    {
        "file_name": "CV_Joshua_Parungao_A2K_Group.docx",
        "company_name": "A2K Group",
        "attn": "Ms. Evelyn Layson — Human Resource Manager",
        "location": "Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Ameritel_BPO.docx",
        "company_name": "Ameritel BPO Services",
        "attn": "Ms. Arjen Moreno — CEO & President",
        "location": "Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Clark_Development_Corp_CDC.docx",
        "company_name": "Clark Development Corporation (CDC)",
        "attn": "Ms. Rachelle S. Yusi, DPA — Manager, Human Resources Division",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Clark_Intl_Airport_CIAC.docx",
        "company_name": "Clark International Airport Corporation (CIAC)",
        "attn": "Mr. Gerry A. Naguit — Human Resource Manager",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_CICTO_San_Fernando.docx",
        "company_name": "City Information and Communications Technology Office (CICTO) — City of San Fernando",
        "attn": "Hon. Vilma B. Caluag (City Mayor) • Thru: Mr. Gian Carlo Angeles (HRMO)",
        "location": "City of San Fernando, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Clark_Outsourcing.docx",
        "company_name": "Clark Outsourcing",
        "attn": "Ms. Kim Aira Sampana — Recruitment Sourcing Supervisor",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Cloudstaff.docx",
        "company_name": "Cloudstaff Philippines, Inc.",
        "attn": "Mr. Renzo Carlo Santiago — Talent Programs and Partnerships Officer",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Hann_Resorts.docx",
        "company_name": "HANN Philippines, Inc. / Hann Resorts",
        "attn": "Ms. Sophia Jael S. Yapan — Learning and Development Assistant, HR Department",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Origo_BPO.docx",
        "company_name": "Origo BPO",
        "attn": "Ms. Stresa Deraco — Executive Assistant",
        "location": "Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Pabacus_Technology.docx",
        "company_name": "Pabacus Technology",
        "attn": "Mr. Joy Cuison — CEO & Founder",
        "location": "Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_PBO_Global.docx",
        "company_name": "PBO Global (PBO Outsourcing)",
        "attn": "Ms. Grace Keila Calilung — HR Manager",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Profitmaster_BPO.docx",
        "company_name": "Profitmaster BPO, Inc.",
        "attn": "Ms. Rowenalen R. Santos — HR Assistant",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Remote_Employee.docx",
        "company_name": "Remote Employee",
        "attn": "Ms. Dana Lois Bondoc Naguit — Head Recruitment Team",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Scrubbed_Global_Services.docx",
        "company_name": "Scrubbed.Net Global Services Inc.",
        "attn": "Mr. Kheldrix Kheyl Caylao — HR Manager",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Shore360.docx",
        "company_name": "Shore360 Inc.",
        "attn": "Ms. Rosely Baniaga — Recruitment Coordinator",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_SORT_Outsourcing.docx",
        "company_name": "SORT Outsourcing Solutions Inc.",
        "attn": "Mr. Rolando Cabrera — HR Administration Staff",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Toro_Cloud.docx",
        "company_name": "Toro Cloud",
        "attn": "Ms. Camille Ann T. Diaz — HR Manager",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_TwistResources.docx",
        "company_name": "TwistResources, Inc.",
        "attn": "Ms. Ma. Fatima Gail Y. Munoz — Recruitment Associate",
        "location": "Clark Freeport Zone, Pampanga"
    },
    {
        "file_name": "CV_Joshua_Parungao_Yokohama_Tire.docx",
        "company_name": "YOKOHAMA Tire Philippines, Inc.",
        "attn": "Ms. Chlowiey Margarette A. Reyes — HR Staff, Talent Acquisition",
        "location": "Clark Freeport Zone, Pampanga"
    }
]

os.makedirs('cv_per_company', exist_ok=True)
os.makedirs('public/cv_per_company', exist_ok=True)

def populate_cv(doc, comp):
    # Header - Centered, text-only
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    add_run(p_name, "JOSHUA O. PARUNGAO", name="Calibri", size_pt=21, bold=True, color=COLOR_PRIMARY)

    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(4)
    add_run(p_sub, "Full-Stack Software Developer | Enterprise Systems Architect | IT Support Specialist", name="Calibri", size_pt=10.5, bold=True, color=COLOR_SECONDARY)

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(5)
    p_contact.paragraph_format.line_spacing = 1.2
    add_run(p_contact, "Pampanga, Philippines • ", name="Calibri", size_pt=9.2, color=COLOR_MUTED)
    add_run(p_contact, "davensitsolutions@gmail.com\n", name="Calibri", size_pt=9.2, bold=True, color=COLOR_ACCENT)
    add_run(p_contact, "Mobile / Tel: 0961-038-8378 • 0905-221-7707 • 0963-309-8692\n", name="Calibri", size_pt=9.2, bold=True, color=COLOR_PRIMARY)
    add_run(p_contact, "Facebook: fb.com/parungao.joshua.ople • Credly Transcript & Verified Badges: credly.com/users/joshua-parungao.ople", name="Calibri", size_pt=9.2, color=COLOR_MUTED)

    # DIRECTED ENDORSEMENT BANNER (Direct to the specific company)
    tbl_direct = doc.add_table(rows=1, cols=1)
    remove_table_borders(tbl_direct)
    tbl_direct.autofit = False
    tbl_direct.alignment = WD_TABLE_ALIGNMENT.CENTER
    c_direct = tbl_direct.rows[0].cells[0]
    c_direct.width = Inches(7.3)
    set_cell_border(c_direct, color_hex="1A365D", sz="10")
    set_cell_background(c_direct, "F8FAFC")
    set_cell_margins(c_direct, top=80, bottom=80, left=120, right=120)

    p_dir = c_direct.paragraphs[0]
    p_dir.paragraph_format.space_before = Pt(2)
    p_dir.paragraph_format.space_after = Pt(2)
    p_dir.paragraph_format.line_spacing = 1.2
    add_run(p_dir, "SUBMITTED FOR ON-THE-JOB TRAINING (OJT) PRACTICUM — 486 HOURS\n", name="Calibri", size_pt=8.8, bold=True, color=COLOR_SECONDARY)
    add_run(p_dir, f"Directed to: {comp['company_name']}\n", name="Calibri", size_pt=10, bold=True, color=COLOR_PRIMARY)
    add_run(p_dir, f"Attention: {comp['attn']} ({comp['location']})\n", name="Calibri", size_pt=9.2, bold=True, color=COLOR_DARK)
    add_run(p_dir, "In Formal Alignment with Official Endorsement by: Ms. Maribeth G. Rivera, OJT Coordinator — University of the Assumption (UA-CIT)", name="Calibri", size_pt=8.8, italic=True, color=COLOR_MUTED)

    # Divider line
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(2)
    p_div.paragraph_format.space_after = Pt(6)
    add_bottom_border(p_div, color_hex="1A365D", sz="12")

    # 1. CURRICULUM VITAE OVERVIEW (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Curriculum Vitae Overview")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_after = Pt(8)
    p_sum.paragraph_format.line_spacing = 1.25
    add_run(p_sum, "Accomplished ", color=COLOR_DARK)
    add_run(p_sum, "Full-Stack Software Developer", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Enterprise Systems Architect", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", and ", color=COLOR_DARK)
    add_run(p_sum, "IT Support Specialist", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, " with extensive hands-on expertise spanning production cloud ERP architecture, distributed offline-first desktop LAN applications, and institutional campus IT infrastructure maintenance. Highly adaptable to function as a ", color=COLOR_DARK)
    add_run(p_sum, "Full-Stack Software Developer", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "IT Support Specialist", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Systems Administrator", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", or ", color=COLOR_DARK)
    add_run(p_sum, "Technical Support Technician", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, " based on the immediate operational needs and technology priorities of the company, leveraging proven experience in both complex software engineering and physical IT hardware/networking diagnostics. A consistent academic honor student (", color=COLOR_DARK)
    add_run(p_sum, "3x President's Lister, 1x Dean's Lister, University IT Quiz Bee Champion", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ") holding accredited industry certifications in ", color=COLOR_DARK)
    add_run(p_sum, "Databases (Pearson VUE)", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Cybersecurity (CertNexus / Certiport)", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Cisco Networking (CCNA Introduction to Networks)", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", and ", color=COLOR_DARK)
    add_run(p_sum, "AWS Cloud Computing", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ". Demonstrated leadership in software engineering teams, multi-branch point-of-sale deployments, and university event management systems.", color=COLOR_DARK)

    # 2. EDUCATION & ACADEMIC HONORS (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Education & Academic Honors")
    add_entry_header(doc, "University of the Assumption (UA)", "Graduating Student (2024 – Present)",
                     "Bachelor of Science in Information Technology (BSIT)", "Pampanga, Philippines")
    add_bullet(doc, "Academic Distinction:", "3x President's Lister (PL) • 1x Dean's Lister (DL).")
    add_bullet(doc, "Collegiate Honors Breakdown:", "President's Lister 2nd Year 1st Sem • President's Lister 2nd Year 2nd Sem • Dean's Lister 3rd Year 1st Sem.")
    add_bullet(doc, "InnovaIT 2025 Leadership Recognition:", "Certificate of Appreciation for Exemplary Leadership, Initiative, and Dedication as Team Leader of Green Python (University Auditorium, Nov 20, 2025).")
    add_bullet(doc, "InnovaIT 2025 Academic Awards:", "3rd Place — Mind Circuit: The IT Quiz Showdown • 3rd Place — Design Dynamo: Jersey Creation Contest.")
    add_bullet(doc, "University IT Quiz Bee Champion:", "1st Place across collegiate software programming, hardware diagnostics, and networking challenges.")
    add_bullet(doc, "Core Technical Coursework:", "Advanced Relational Database Architecture (PostgreSQL/MySQL), CCNA Computer Networks & Subnetting, Systems Analysis and Enterprise Design, Computer Hardware Engineering & Diagnostics, Information Assurance and Network Security.")

    add_entry_header(doc, "St. Nicolas College of Business and Technology (SNC)", "Prior Collegiate Term",
                     "Information Technology Program (Transferee)", "Pampanga, Philippines")
    add_bullet(doc, "Academic Honors:", "President's Lister (PL) — 1st Year, 1st Semester.")
    add_bullet(doc, "Foundations:", "Completed fundamental foundations in programming algorithms, hardware configuration, and discrete mathematics.")

    add_entry_header(doc, "Secondary & Basic Education", "Graduated",
                     "High School & Elementary Foundations", "Philippines")
    add_bullet(doc, "Secondary Education:", "Senior High School / High School: Mariano Marcos Memorial High School • Arellano University.")
    add_bullet(doc, "Primary Education:", "Primary School: Paaralang Fernando Ma. Guerrero (FMGES).")

    # 3. INDUSTRY CERTIFICATIONS (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Industry Certifications & Accreditations")
    cv_certs = [
        ("IT Specialist — Databases", "Pearson VUE & Certiport", "Verified Digital Credential • Issued May 25, 2025",
         "Demonstrates verified competency in relational database design, ANSI SQL queries, schema normalization, ACID compliance, index optimization, and secure table relations."),
        ("IT Specialist — Cybersecurity", "Certiport & CertNexus", "Verified Digital Credential • Validity: Active through July 22, 2031",
         "Validates core principles of threat modeling, cryptographic access controls, network intrusion detection, risk mitigation, and security compliance."),
        ("CCNA: Introduction to Networks", "Cisco Networking Academy", "Verified Cisco Academy Credential • Issued May 30, 2025",
         "Covers IPv4/IPv6 address provisioning, VLSM subnetting, Ethernet switching fundamentals, Cisco IOS router configuration, and OSI / TCP/IP layer diagnostics."),
        ("AWS Academy Graduate — Cloud Foundations", "Amazon Web Services (AWS)", "AWS Training and Certification • Issued May 11, 2026",
         "Mastery in AWS core infrastructure (IAM, EC2, S3, VPC, RDS), cloud security architecture, serverless fundamentals, and cost governance.")
    ]
    for title, issuer, meta, desc in cv_certs:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3)
        p.paragraph_format.space_after = Pt(1)
        add_run(p, title + " | ", bold=True, color=COLOR_PRIMARY)
        add_run(p, issuer, bold=True, color=COLOR_SECONDARY)
        
        p_meta = doc.add_paragraph()
        p_meta.paragraph_format.space_before = Pt(0)
        p_meta.paragraph_format.space_after = Pt(1)
        add_run(p_meta, meta, italic=True, size_pt=9.0, color=COLOR_MUTED)

        p_desc = doc.add_paragraph()
        p_desc.paragraph_format.space_before = Pt(0)
        p_desc.paragraph_format.space_after = Pt(4)
        add_run(p_desc, desc, size_pt=9.2, color=COLOR_DARK)

    # 4. PROFESSIONAL EXPERIENCE & APPRENTICESHIP (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Professional Experience & Apprenticeship")

    # OMISS
    add_entry_header(doc, "Office of the Management Information Systems and Services (OMISS)", "August 2024 – Present",
                     "Student Apprentice — IT Systems, Infrastructure & Technical Support", "University of the Assumption")
    add_bullet(doc, "Hardware & OS Diagnostics:", "Provide front-line technical support, hardware troubleshooting, and operating system diagnostics for institutional desktops and laptops across university administrative offices.")
    add_bullet(doc, "Network Infrastructure:", "Maintain, configure, and troubleshoot network infrastructure, switches, campus access points, and structured cabling drops.")
    add_bullet(doc, "Printer Fleet Servicing:", "Service office printers, continuous ink supply systems (CISS), and shared network print servers ensuring continuous administrative operations.")
    add_bullet(doc, "UA Mesh Deployment:", "Engineered, coded, and deployed the official UA Mesh device registration and network authorization web application, expediting campus Wi-Fi access control for thousands of students and faculty members.")

    # Freelance
    add_entry_header(doc, "Freelance Engineering & Client Deployments", "2024 – Present",
                     "Full-Stack Software Architect, Hardware Specialist & Technical Consultant", "Commercial & Enterprise Clients")
    add_bullet(doc, "Arunafeltz Deployment:", "Architected and launched Arunafeltz Multi-Branch Cloud POS & ERP, handling active production inventory tracking across branches in San Fernando and Mabalacat.")
    add_bullet(doc, "MedC Drugstore Suite:", "Engineered MedC Enterprise 3-App LAN Suite, an offline-first retail drugstore POS ecosystem with automated Batch FIFO expiry tracking and zero-latency local communication.")
    add_bullet(doc, "O'Clear Dental Clinic ERP:", "Currently developing O'Clear Dental Clinic Practice Management, POS & Patient Portal, uniting online appointment booking with SMS/Email reminders, Electronic Health Records (EHR), and PayMongo digital payments.")
    add_bullet(doc, "Workstation & PC Assembly:", "Built, diagnosed, repaired, and upgraded custom desktop computers, workstations, and laptops for residential and commercial customers.")
    add_bullet(doc, "CCTV Surveillance:", "Installed, focused, and configured CCTV security camera systems with DVR/NVR network remote access.")
    add_bullet(doc, "Structured Cabling & LAN:", "Engineered local area networks (LAN), crimped Cat6 cables, deployed managed switches, and configured enterprise routers.")

    # MTC Ads
    add_entry_header(doc, "MTC Ads and General Merchandise", "March 2024 – July 2024",
                     "Graphic Artist", "Pampanga, Philippines")
    add_bullet(doc, "Visual Branding:", "Developed commercial graphic designs, vector corporate logos, advertising banners, and product labels.")
    add_bullet(doc, "High-Impact Print Media:", "Crafted layouts for high-impact print media, promotional brochures, business cards, and marketing collaterals adhering to fabrication specs.")

    # Topbright Soap
    add_entry_header(doc, "Topbright Soap Manufacturing OPC", "February 2023 – February 2024",
                     "Graphic Artist & IT Support Specialist", "Pampanga, Philippines")
    add_bullet(doc, "Packaging Concepts:", "Designed unique commercial packaging concepts, waterproof chemical product labels, and seasonal marketing collaterals under rapid manufacturing deadlines.")
    add_bullet(doc, "IT Troubleshooting:", "Handled IT troubleshooting and preventative maintenance for office computers, multi-function printers, and CCTV surveillance systems.")

    # CBA
    add_entry_header(doc, "Cabalen Basketball Association (CBA)", "2022 – February 2023",
                     "Photographer / Graphic Artist / Video Editor", "Pampanga, Philippines")
    add_bullet(doc, "Sports Media:", "Captured high-shutter action photography during live basketball tournament games.")
    add_bullet(doc, "Promotions & Broadcasts:", "Produced and edited multimedia promo reels, social media game updates, and live streaming broadcasts.")

    # 5. FEATURED SYSTEMS (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Featured Systems & Software Architecture")

    # POSynctify
    add_entry_header(doc, "POSynctify — Universal Business Cloud POS & Management Platform", "Universal Production Platform",
                     "React 19, Vite, Tailwind CSS, Node.js, Express, Prisma ORM, PostgreSQL, IndexedDB, Docker, Coolify", "Enterprise Architecture")
    add_bullet(doc, "Offline-First Engine:", "Engineered an offline-first IndexedDB replication engine with automated reconciliation upon network reconnect.")
    add_bullet(doc, "PayMongo Integration:", "Integrated PayMongo national QR Ph digital payments with automated payment confirmation webhooks.")
    add_bullet(doc, "Financial Ledgers:", "Architected automated e-warranty receipts via SMTP, double-entry customer AR financing ledgers (3–24 mos), and Six-Layer financial reports.")

    # Arunafeltz
    add_entry_header(doc, "Arunafeltz — Enterprise Multi-Branch Cloud POS & Service ERP", "Active Multi-Branch Operations",
                     "React 18, Vite, Node.js, Express, Prisma ORM, PostgreSQL, Tailwind CSS", "Production Client Deployment")
    add_bullet(doc, "Serialized Custody:", "Built strict serialized inventory tracing preventing duplicate PO registration and ensuring unbroken chain-of-custody.")
    add_bullet(doc, "Operational Workflows:", "Designed real-time cashiering, multi-branch inventory transfers, technician job orders, and 5-tier role-based access control (RBAC).")

    # MedC
    add_entry_header(doc, "MedC — Enterprise LAN-Based Drugstore POS & Inventory Suite", "Distributed 3-App Ecosystem",
                     "Electron, React 18, Vite, Express, SQLite WAL Mode, Windows NSIS Installers", "On-Premise Desktop Production")
    add_bullet(doc, "3-Tier Ecosystem:", "Architected a 3-tier LAN ecosystem (MEDC.S Server Controller, MEDC.CSM Cashier, and MEDC.SASM Store Admin) operating with zero internet lag.")
    add_bullet(doc, "Batch FIFO & Dispensing:", "Engineered Batch FIFO expiry tracking with 1-click expired batch write-offs, PCS/BOX dynamic unit matrices, and SQLite WAL concurrency.")

    # Sync In
    add_entry_header(doc, "Sync In — Smart Attendance & Cryptographic Session Ecosystem", "Active Institutional Deployment",
                     "React Native, Expo, Electron, React 19, Django REST Framework, Python, DSA SHA-256", "University of the Assumption IT Dept")
    add_bullet(doc, "Cryptographic Security:", "Constructed a tamper-proof attendance verification architecture utilizing DSA (Digital Signature Algorithm with SHA-256) cryptographic signatures.")
    add_bullet(doc, "Dynamic Rotation:", "Implemented rolling Dynamic Interval QR code rotation preventing screenshot forwarding, attendance proxying, and replay attacks.")

    # UA Mesh
    add_entry_header(doc, "UA Mesh — Campus Network Device Authorization Portal", "Active Production Portal",
                     "Google Gemini 2.5 Flash Vision AI, RFC 7042 MAC Guard, pfSense Captive Portal Integration", "University of the Assumption OMISS")
    add_bullet(doc, "Multimodal Verification:", "Spearheaded multimodal AI verification validating student registration cards while enforcing strict IEEE 802 / RFC 7042 hardware MAC verification.")
    add_bullet(doc, "Access Control:", "Streamlined network security and eliminated unauthorized spoofing on the institutional Wi-Fi infrastructure.")

    # 6. COMPREHENSIVE SKILLS TABLE (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Comprehensive Skills & Technical Competencies")
    skills_data = [
        ("Languages & Scripting:", "JavaScript (ES6+), TypeScript, Python, SQL, C++, HTML5, CSS3, JSON, Bash Shell Scripting"),
        ("Frontend & Mobile:", "React 18 / 19, React Native, Expo, Vite, Tailwind CSS, Bootstrap 5, Redux Toolkit, Context API"),
        ("Desktop & Architecture:", "Electron.js, Node.js IPC, Windows NSIS Installers, Multi-Tier LAN Architecture"),
        ("Backend & Database:", "Node.js, Express.js, Django REST Framework, PostgreSQL, Prisma ORM (ACID Transactions), SQLite WAL, MySQL"),
        ("Security & AI:", "Gemini 2.5 Flash Multimodal Vision AI, DSA SHA-256 Digital Signatures, Dynamic Interval QR, RFC 7042 MAC Guard"),
        ("Hardware & Systems Admin:", "PC & Laptop Assembly / Diagnostics, Component Repair, OS Imaging, CCTV Installation & DVR/NVR Config"),
        ("Network & Peripherals:", "LAN Structured Cabling (Cat6), Switch / Router Config, pfSense Captive Portals, Office Printer Servicing (CISS)"),
        ("Creative & Multimedia:", "Adobe Photoshop, Illustrator, Premiere Pro, Lightroom, CorelDRAW, Product Packaging, Commercial Photography")
    ]
    tbl_skills = doc.add_table(rows=len(skills_data), cols=2)
    remove_table_borders(tbl_skills)
    tbl_skills.autofit = False
    for r_idx, (lbl, val) in enumerate(skills_data):
        row = tbl_skills.rows[r_idx]
        row.cells[0].width = Inches(2.2)
        row.cells[1].width = Inches(5.1)
        
        p0 = row.cells[0].paragraphs[0]
        p0.paragraph_format.space_before = Pt(1)
        p0.paragraph_format.space_after = Pt(2)
        add_run(p0, lbl, bold=True, size_pt=9.3, color=COLOR_PRIMARY)
        
        p1 = row.cells[1].paragraphs[0]
        p1.paragraph_format.space_before = Pt(1)
        p1.paragraph_format.space_after = Pt(2)
        add_run(p1, val, size_pt=9.3, color=COLOR_DARK)

    # 7. CHARACTER REFERENCES (EXACT ORIGINAL TEXT!)
    add_heading(doc, "Character & Professional References")
    ref_tbl = doc.add_table(rows=1, cols=3)
    remove_table_borders(ref_tbl)
    ref_tbl.autofit = False
    ref_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    widths = [Inches(2.4), Inches(2.4), Inches(2.4)]
    
    refs = [
        ("Dr. Claire Ann T. Cordova", "Dentist", "0917-975-8276"),
        ("Mylene Bambie Malit", "Businesswoman", "0919-080-8975"),
        ("Shiem Mas Sison", "Businessman", "0961-541-3646")
    ]
    for idx, (name, role, phone) in enumerate(refs):
        cell = ref_tbl.rows[0].cells[idx]
        cell.width = widths[idx]
        set_cell_border(cell, color_hex="CBD5E1", sz="6")
        set_cell_background(cell, "F8FAFC")
        set_cell_margins(cell, top=100, bottom=100, left=120, right=120)
        
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(2)
        add_run(p, name + "\n", bold=True, size_pt=10, color=COLOR_PRIMARY)
        add_run(p, role + "\n", bold=True, size_pt=9.3, color=COLOR_SECONDARY)
        add_run(p, "Mobile: ", size_pt=9.0, color=COLOR_MUTED)
        add_run(p, phone, bold=True, size_pt=9.3, color=COLOR_ACCENT)

# Generate the 19 individual CV files
for comp in companies:
    doc = docx.Document()
    sec = doc.sections[0]
    sec.top_margin = Inches(0.48)
    sec.bottom_margin = Inches(0.48)
    sec.left_margin = Inches(0.58)
    sec.right_margin = Inches(0.58)
    
    populate_cv(doc, comp)
    
    out_path = os.path.join('cv_per_company', comp['file_name'])
    pub_path = os.path.join('public/cv_per_company', comp['file_name'])
    doc.save(out_path)
    doc.save(pub_path)

print("Generated all 19 CV files!")

# Generate Master Compilation of all 19 CVs
master_cv_doc = docx.Document()
sec = master_cv_doc.sections[0]
sec.top_margin = Inches(0.48)
sec.bottom_margin = Inches(0.48)
sec.left_margin = Inches(0.58)
sec.right_margin = Inches(0.58)

for idx, comp in enumerate(companies):
    if idx > 0:
        master_cv_doc.add_page_break()
    populate_cv(master_cv_doc, comp)

# Save Master Compilation of all 19 CVs
try:
    master_cv_doc.save("cv_per_company/ALL_19_CV_COMPILATION.docx")
    master_cv_doc.save("public/cv_per_company/ALL_19_CV_COMPILATION.docx")
    print("Saved ALL_19_CV_COMPILATION.docx successfully!")
except PermissionError:
    master_cv_doc.save("cv_per_company/ALL_19_CV_COMPILATION_V2.docx")
    master_cv_doc.save("public/cv_per_company/ALL_19_CV_COMPILATION_V2.docx")
    print("ALL_19_CV_COMPILATION.docx is open in Word; saved as ALL_19_CV_COMPILATION_V2.docx!")
