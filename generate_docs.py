import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

# Color palette
COLOR_PRIMARY = RGBColor(15, 23, 42)      # Deep Navy #0F172A
COLOR_SECONDARY = RGBColor(30, 58, 138)   # Royal Navy #1E3A8A
COLOR_ACCENT = RGBColor(30, 64, 175)      # Blue Link #1E40AF
COLOR_MUTED = RGBColor(71, 85, 105)       # Slate Gray #475569
COLOR_DARK = RGBColor(30, 41, 59)         # Dark Charcoal #1E293B

def set_para_font(p, name="Calibri", size_pt=10, bold=False, italic=False, color=COLOR_DARK):
    for run in p.runs:
        run.font.name = name
        run.font.size = Pt(size_pt)
        run.bold = bold
        run.font.italic = italic
        run.font.color.rgb = color

def add_run(p, text, name="Calibri", size_pt=10, bold=False, italic=False, color=COLOR_DARK):
    run = p.add_run(text)
    run.font.name = name
    run.font.size = Pt(size_pt)
    run.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return run

def add_bottom_border(paragraph, color_hex="CBD5E1", sz="12"):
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

    # Row 0: Title & Date
    p0 = table.rows[0].cells[0].paragraphs[0]
    p0.paragraph_format.space_before = Pt(3)
    p0.paragraph_format.space_after = Pt(1)
    add_run(p0, title_left, name="Calibri", size_pt=10.2, bold=True, color=COLOR_PRIMARY)

    p1 = table.rows[0].cells[1].paragraphs[0]
    p1.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p1.paragraph_format.space_before = Pt(3)
    p1.paragraph_format.space_after = Pt(1)
    add_run(p1, date_right, name="Calibri", size_pt=9.5, bold=True, color=COLOR_SECONDARY)

    # Row 1: Subtitle & Location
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
        add_run(p, strong_prefix + " ", name="Calibri", size_pt=9.4, bold=True, color=COLOR_PRIMARY)
    add_run(p, text, name="Calibri", size_pt=9.4, color=COLOR_DARK)
    return p

def prepare_profile_crop():
    from PIL import Image, ImageDraw
    if not os.path.exists("public/image/profile.jpg"):
        return None
    im = Image.open('public/image/profile.jpg')
    w, h = im.size

    target_ratio = 98.0 / 116.0
    crop_w = w
    crop_h = int(crop_w / target_ratio)
    if crop_h > h:
        crop_h = h
        crop_w = int(crop_h * target_ratio)

    offset_y = int((h - crop_h) * 0.15)
    offset_x = (w - crop_w) // 2

    cropped = im.crop((offset_x, offset_y, offset_x + crop_w, offset_y + crop_h))
    final_w, final_h = 392, 464
    resized = cropped.resize((final_w, final_h), Image.Resampling.LANCZOS).convert('RGB')

    radius = 24
    mask = Image.new('L', (final_w, final_h), 0)
    draw_mask = ImageDraw.Draw(mask)
    draw_mask.rounded_rectangle([(0, 0), (final_w - 1, final_h - 1)], radius=radius, fill=255)

    final_img = Image.new('RGB', (final_w, final_h), (255, 255, 255))
    final_img.paste(resized, (0, 0), mask=mask)

    border_draw = ImageDraw.Draw(final_img)
    border_width = 8
    border_draw.rounded_rectangle(
        [(border_width // 2, border_width // 2), (final_w - 1 - border_width // 2, final_h - 1 - border_width // 2)],
        radius=radius,
        outline=(26, 54, 93),
        width=border_width
    )

    out_path = 'public/image/profile_resume_crop.png'
    final_img.save(out_path, 'PNG', quality=95)
    return out_path

# -------------------------------------------------------------
# 1. BUILD RESUME DOCX
# -------------------------------------------------------------
def build_resume():
    doc = docx.Document()
    sec = doc.sections[0]
    sec.top_margin = Inches(0.45)
    sec.bottom_margin = Inches(0.45)
    sec.left_margin = Inches(0.55)
    sec.right_margin = Inches(0.55)

    # Header with Photo (Table with 2 cells: left info, right photo)
    header_tbl = doc.add_table(rows=1, cols=2)
    remove_table_borders(header_tbl)
    header_tbl.autofit = False
    header_tbl.rows[0].cells[0].width = Inches(6.0)
    header_tbl.rows[0].cells[1].width = Inches(1.3)
    header_tbl.rows[0].cells[1].vertical_alignment = WD_ALIGN_VERTICAL.CENTER

    # Left cell
    c0 = header_tbl.rows[0].cells[0]
    p_name = c0.paragraphs[0]
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    add_run(p_name, "JOSHUA O. PARUNGAO", name="Calibri", size_pt=20, bold=True, color=COLOR_PRIMARY)

    p_sub = c0.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(4)
    add_run(p_sub, "Full-Stack Software Developer | Enterprise Systems Architect | IT Support Specialist", name="Calibri", size_pt=10.5, bold=True, color=COLOR_SECONDARY)

    p_contact = c0.add_paragraph()
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(4)
    p_contact.paragraph_format.line_spacing = 1.2
    add_run(p_contact, "Pampanga, Philippines • ", name="Calibri", size_pt=9.2, color=COLOR_MUTED)
    add_run(p_contact, "davensitsolutions@gmail.com\n", name="Calibri", size_pt=9.2, bold=True, color=COLOR_ACCENT)
    add_run(p_contact, "Mobile: 0961-038-8378 • 0905-221-7707 • 0963-309-8692\n", name="Calibri", size_pt=9.2, bold=True, color=COLOR_PRIMARY)
    add_run(p_contact, "Facebook: ", name="Calibri", size_pt=9.2, color=COLOR_MUTED)
    add_run(p_contact, "fb.com/parungao.joshua.ople", name="Calibri", size_pt=9.2, color=COLOR_ACCENT)
    add_run(p_contact, " • Credly Transcript: ", name="Calibri", size_pt=9.2, color=COLOR_MUTED)
    add_run(p_contact, "credly.com/users/joshua-parungao.ople", name="Calibri", size_pt=9.2, color=COLOR_ACCENT)

    # Right cell - Photo (Identical to web: cropped to face/shoulders with rounded corners and #1a365d border)
    c1 = header_tbl.rows[0].cells[1]
    p_pic = c1.paragraphs[0]
    p_pic.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    crop_path = "public/image/profile_resume_crop.png"
    if not os.path.exists(crop_path):
        crop_path = prepare_profile_crop()
    if crop_path and os.path.exists(crop_path):
        run_pic = p_pic.add_run()
        run_pic.add_picture(crop_path, width=Inches(1.15), height=Inches(1.36))

    # Header bottom border line
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(2)
    p_div.paragraph_format.space_after = Pt(6)
    add_bottom_border(p_div, color_hex="1A365D", sz="16")

    # PROFESSIONAL SUMMARY
    add_heading(doc, "Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_after = Pt(6)
    p_sum.paragraph_format.line_spacing = 1.2
    add_run(p_sum, "Results-driven ", color=COLOR_DARK)
    add_run(p_sum, "Full-Stack Software Developer", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Enterprise Systems Architect", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", and ", color=COLOR_DARK)
    add_run(p_sum, "IT Support Specialist", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, " with verified expertise across enterprise cloud applications, distributed offline-first LAN desktop ecosystems, and hands-on IT infrastructure maintenance. Adaptable to perform as a ", color=COLOR_DARK)
    add_run(p_sum, "Full-Stack Software Developer", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "IT Support Specialist", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", or ", color=COLOR_DARK)
    add_run(p_sum, "Systems Technician", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, " depending on company requirements, backed by hands-on track record deploying production Cloud ERPs, multi-branch POS platforms with serialized tracking, and AI-driven network authorization portals. Backed by industry-standard credentials in ", color=COLOR_DARK)
    add_run(p_sum, "Cybersecurity (Pearson VUE / CertNexus)", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Databases (Pearson VUE)", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", ", color=COLOR_DARK)
    add_run(p_sum, "Cisco CCNA (Networking Fundamentals)", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", and ", color=COLOR_DARK)
    add_run(p_sum, "AWS Cloud Foundations", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ", alongside consistent collegiate honors (", color=COLOR_DARK)
    add_run(p_sum, "3x President's Lister, 1x Dean's Lister, University IT Quiz Bee Champion", bold=True, color=COLOR_PRIMARY)
    add_run(p_sum, ").", color=COLOR_DARK)

    # TECHNICAL PROFICIENCIES
    add_heading(doc, "Technical Proficiencies & Skills")
    skills = [
        ("Software Engineering & Languages:", "JavaScript (ES6+), TypeScript, Python, SQL, C++, HTML5, CSS3, JSON, Bash Shell Scripting."),
        ("Frontend & Mobile:", "React 18, React 19, React Native, Expo, Vite, Tailwind CSS, Bootstrap 5, Redux Toolkit, Context API."),
        ("Desktop Architecture:", "Electron.js, Node.js IPC, Windows NSIS Distribution, Multi-Process LAN Suites."),
        ("Backend & Database Architecture:", "Node.js, Express.js, Django REST Framework, PostgreSQL, Prisma ORM (ACID Transactions), SQLite (WAL Concurrency Mode), MySQL, RESTful APIs."),
        ("AI, Security & Cryptography:", "Google Gemini 2.5 Flash Multimodal Vision AI, RFC 7042 MAC Randomization Detection, DSA SHA-256 Digital Signatures, Dynamic Interval QR Algorithms, pfSense Captive Portal Integration."),
        ("IT Support, Hardware & Networking:", "Computer & Laptop Diagnostics, Component Assembly & Repair, CCTV Surveillance & NVR Setup, Printer Servicing (Continuous Ink Systems / Print Servers), LAN Cabling & Switch Configuration."),
        ("DevOps & Multimedia:", "Docker, Git, GitHub, Postman, Linux CLI, Adobe Photoshop, Illustrator, Premiere Pro, Lightroom, CorelDRAW.")
    ]
    for cat, desc in skills:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_before = Pt(1)
        p.paragraph_format.space_after = Pt(2)
        add_run(p, cat + " ", bold=True, color=COLOR_PRIMARY)
        add_run(p, desc, color=COLOR_DARK)

    # PROFESSIONAL WORK EXPERIENCE
    add_heading(doc, "Professional Work Experience")
    
    # 1. OMISS
    add_entry_header(doc, "Office of the Management Information Systems and Services (OMISS)", "August 2024 – Present",
                     "Student Apprentice & IT Systems Developer — University of the Assumption", "Pampanga, Philippines")
    add_bullet(doc, "UA Mesh AI Automation:", "Architected and deployed UA Mesh, an automated campus network device registration portal integrating Google Gemini Vision AI to extract and validate physical Wi-Fi MAC addresses and student IDs, eliminating human data-entry bottlenecks.")
    add_bullet(doc, "Hardware Maintenance & Assembly:", "Diagnosed, assembled, formatted, and repaired university desktop towers, laptops, and peripheral hardware across campus offices.")
    add_bullet(doc, "Printer Fleet Servicing:", "Maintained and serviced office printers, continuous ink supply systems (CISS), and network print servers ensuring continuous administrative operations.")
    add_bullet(doc, "Campus Network Administration:", "Assisted network administrators in LAN structured cabling, switch port configurations, and pfSense firewall captive portal MAC authorization.")

    # 2. Freelance & Production Deployments
    add_entry_header(doc, "Freelance & Production Deployments", "2024 – Present",
                     "Full-Stack Developer, IT Hardware Specialist & Creative Consultant", "Pampanga, Philippines")
    add_bullet(doc, "Arunafeltz Cloud POS & ERP:", "Architected, built, and launched a multi-branch Cloud POS & ERP platform serving retail hardware branches across San Fernando and Mabalacat, automating serialized PO receiving, live cashiering, technician job order management, and commission calculations.")
    add_bullet(doc, "MedC Offline-First Desktop Suite:", "Engineered a mission-critical 3-app desktop LAN drugstore POS and inventory management suite deployed on dedicated gigabit on-premise local networks with zero cloud dependencies.")
    add_bullet(doc, "O'Clear Dental Clinic ERP:", "Actively developing a complete practice management ERP with automated SMS/email reminders, digital PayMongo payment processing, and electronic health record (EHR) treatment ledgers.")
    add_bullet(doc, "On-Site Hardware & Network Services:", "Diagnosed motherboard/OS issues, assembled custom high-performance workstations, deployed multi-channel CCTV surveillance networks, and configured structured network cabling for private enterprise clients.")

    # 3. MTC Ads
    add_entry_header(doc, "MTC Ads and General Merchandise", "March 2024 – July 2024",
                     "Graphic Artist & Layout Designer", "Pampanga, Philippines")
    add_bullet(doc, "Branding & Print Production:", "Designed vector logos, product decals, stickers, large-format marketing banners, and advertising collaterals for commercial retail clients.")
    add_bullet(doc, "Fabrication Specifications:", "Formatted print-ready vector layouts adhering to strict color profile management, resolution specs, and die-cut fabrication standards.")

    # 4. Topbright Soap
    add_entry_header(doc, "Topbright Soap Manufacturing OPC", "February 2023 – February 2024",
                     "Graphic Artist & IT Support Specialist", "Pampanga, Philippines")
    add_bullet(doc, "Packaging & Product Labels:", "Developed commercial product packaging concepts, waterproof chemical labels, promotional banners, and branding materials under rapid manufacturing deadlines.")
    add_bullet(doc, "IT Diagnostics & CCTV Maintenance:", "Serviced office printers, maintained multi-channel CCTV surveillance systems, and resolved workstation operating system and network connectivity bottlenecks.")

    # 5. Cabalen Basketball Association
    add_entry_header(doc, "Cabalen Basketball Association", "2022 – February 2023",
                     "Photographer / Graphic Artist / Editor", "Pampanga, Philippines")
    add_bullet(doc, "Action Media & Broadcast Graphics:", "Captured high-action sports photography, edited multi-camera live tournament game footage, and managed social media promotional branding and live tournament graphics.")

    # KEY PRODUCTION PROJECTS
    add_heading(doc, "Key Production Software Projects")

    # MedC
    add_entry_header(doc, "MedC — Enterprise LAN-Based Drugstore POS, Expiry Tracking & Inventory ERP", "Production Suite",
                     "Tech Stack: Electron, React 18, Express.js, SQLite (WAL Mode), Vite, Windows NSIS", "Offline-First LAN")
    add_bullet(doc, "Distributed Architecture:", "Architected an on-premise 3-tier desktop LAN ecosystem comprising MEDC.S (Server Controller), MEDC.CSM (Cashier POS), and MEDC.SASM (Store Administrator).")
    add_bullet(doc, "Dynamic Unit Matrix:", "Engineered dynamic PCS <-> BOX real-time conversion between bulk box deliveries and loose pill dispensing with zero inventory drift.")
    add_bullet(doc, "Batch FIFO Expiry Control:", "Implemented Batch-Level FIFO Expiry Tracking with automated color-coded alerts and a 1-click audited disposal protocol for expired pharmaceuticals.")

    # Arunafeltz
    add_entry_header(doc, "Arunafeltz — Enterprise Multi-Branch Cloud POS, Inventory & Service ERP", "Production Portal",
                     "Tech Stack: React 18, Vite, Node.js, Express, PostgreSQL, Prisma ORM, Tailwind CSS", "Multi-Branch Cloud")
    add_bullet(doc, "Serialized Asset Tracking:", "Built end-to-end serialized barcode tracking from purchase order (PO) ingestion down to final customer invoice, enforcing strict audit compliance.")
    add_bullet(doc, "ACID Concurrency Safety:", "Implemented interactive Prisma ACID transactions preventing concurrency overselling across remote branch inventories.")

    # O'Clear
    add_entry_header(doc, "O'Clear Dental Clinic — Enterprise Practice Management, POS & Patient Portal", "Active Development",
                     "Tech Stack: Node.js, Express, PayMongo Digital Payments, Semaphore SMS, Resend Email API", "Clinical ERP")
    add_bullet(doc, "Practice Management & EHR:", "Architected full-featured dental practice management unifying patient online scheduling, SMS/Email reminder dispatches, and Electronic Health Records (EHR).")
    add_bullet(doc, "Digital Checkout:", "Integrated PayMongo national QR Ph digital checkout, clinical supplies inventory control, and dental cashiering.")

    # Sync In
    add_entry_header(doc, "Sync In — Cross-Platform Smart Attendance & Cryptographic Session Ecosystem", "Institutional Production",
                     "Tech Stack: React Native, Expo, Electron, React 19, Django REST Framework, Python, DSA SHA-256", "Active Campus App")
    add_bullet(doc, "Cryptographic Signatures:", "Enforced tamper-proof attendance via DSA (Digital Signature Algorithm with SHA-256) cryptographic payload signatures and rolling Dynamic Interval QR rotation.")

    # UA Mesh
    add_entry_header(doc, "UA Mesh — Campus Network Device Authorization Portal & AI MAC Validator", "Institutional Production",
                     "Tech Stack: React 19, TypeScript, Google Gemini 2.5 Flash Vision AI, Node.js, Express, Prisma, PostgreSQL", "Active Portal")
    add_bullet(doc, "Multimodal Vision AI:", "Integrated multimodal Google Gemini Vision AI to automatically extract, parse, and validate physical Wi-Fi MAC addresses and student IDs from screenshots, with RFC 7042 randomized MAC protection.")

    # CERTIFICATIONS
    add_heading(doc, "Certifications & Industry Credentials")
    certs = [
        ("IT Specialist - Cybersecurity", "Certiport (Pearson VUE) & CertNexus", "Verification Code: PzVV-uS3J • Valid through July 22, 2031 (Awarded July 22, 2026)"),
        ("IT Specialist - Databases", "Certiport (Pearson VUE)", "Relational database architecture, relational modeling, DDL/DML SQL query construction (Issued May 25, 2025)"),
        ("CCNA: Introduction to Networks", "Cisco Networking Academy • University of the Assumption", "Enterprise network architecture, IPv4/IPv6 subnetting, router & switch configuration (Completed May 30, 2025)"),
        ("AWS Academy Graduate - Cloud Foundations", "Amazon Web Services (AWS) Academy", "Comprehensive 20-hour cloud architecture, IAM security, compute, storage, and pricing governance (Issued May 11, 2026)")
    ]
    for title, issuer, meta in certs:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(2)
        add_run(p, title + " • ", bold=True, color=COLOR_PRIMARY)
        add_run(p, issuer, bold=True, color=COLOR_SECONDARY)
        p_sub = doc.add_paragraph()
        p_sub.paragraph_format.space_before = Pt(0)
        p_sub.paragraph_format.space_after = Pt(4)
        add_run(p_sub, meta, italic=True, size_pt=9.0, color=COLOR_MUTED)

    p_cred = doc.add_paragraph()
    p_cred.paragraph_format.space_after = Pt(4)
    add_run(p_cred, "Credly Official Transcript: ", bold=True, color=COLOR_PRIMARY)
    add_run(p_cred, "https://www.credly.com/users/joshua-parungao.ople", color=COLOR_ACCENT)

    # EDUCATION & ACADEMIC HONORS
    add_heading(doc, "Education & Academic Honors")
    add_entry_header(doc, "University of the Assumption", "Graduating Student (2024 – Present)",
                     "Bachelor of Science in Information Technology (BSIT)", "Pampanga, Philippines")
    add_bullet(doc, "Academic Distinction:", "3x President's Lister (PL) • 1x Dean's Lister (DL)")
    add_bullet(doc, "Exemplary Leadership Award:", "Team Leader of Green Python • InnovaIT 2025 (University of the Assumption Auditorium)")
    add_bullet(doc, "Third Place — Mind Circuit (The IT Quiz Showdown):", "InnovaIT 2025 • University of the Assumption")
    add_bullet(doc, "Third Place — Design Dynamo (Jersey Creation Contest):", "InnovaIT 2025 • University of the Assumption")
    add_bullet(doc, "Champion / 1st Place:", "University IT Quiz Bee Championship (Programming, Hardware Diagnostics & Networking)")

    add_entry_header(doc, "St. Nicolas College of Business and Technology", "Prior Institution (1st Year)",
                     "Information Technology Program (Foundational Coursework)", "Pampanga, Philippines")
    add_bullet(doc, "President's Lister (PL):", "1st Year 1st Semester academic honor recognition.")

    # CHARACTER REFERENCES
    add_heading(doc, "Character References")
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
        add_run(p, name + "\n", bold=True, size_pt=9.8, color=COLOR_PRIMARY)
        add_run(p, role + "\n", bold=True, size_pt=9.2, color=COLOR_SECONDARY)
        add_run(p, "Mobile: ", size_pt=9.0, color=COLOR_MUTED)
        add_run(p, phone, bold=True, size_pt=9.2, color=COLOR_ACCENT)

    # Save files
    os.makedirs("public", exist_ok=True)
    doc.save("public/Joshua_O_Parungao_Resume.docx")
    doc.save("public/resume.docx")
    doc.save("Joshua_O_Parungao_Resume.docx")
    if os.path.exists("dist"):
        doc.save("dist/Joshua_O_Parungao_Resume.docx")
        doc.save("dist/resume.docx")
    print("Resume docx successfully generated.")

# -------------------------------------------------------------
# 2. BUILD COMPREHENSIVE CV DOCX
# -------------------------------------------------------------
def build_cv():
    doc = docx.Document()
    sec = doc.sections[0]
    sec.top_margin = Inches(0.5)
    sec.bottom_margin = Inches(0.5)
    sec.left_margin = Inches(0.6)
    sec.right_margin = Inches(0.6)

    # Header - Centered, text-only (per user request: sa cv kahit walang image)
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(3)
    add_run(p_name, "JOSHUA O. PARUNGAO", name="Calibri", size_pt=22, bold=True, color=COLOR_PRIMARY)

    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(5)
    add_run(p_sub, "Full-Stack Software Developer | Enterprise Systems Architect | IT Support Specialist", name="Calibri", size_pt=11, bold=True, color=COLOR_SECONDARY)

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(6)
    p_contact.paragraph_format.line_spacing = 1.25
    add_run(p_contact, "Pampanga, Philippines • ", name="Calibri", size_pt=9.5, color=COLOR_MUTED)
    add_run(p_contact, "davensitsolutions@gmail.com\n", name="Calibri", size_pt=9.5, bold=True, color=COLOR_ACCENT)
    add_run(p_contact, "Mobile / Tel: 0961-038-8378 • 0905-221-7707 • 0963-309-8692\n", name="Calibri", size_pt=9.5, bold=True, color=COLOR_PRIMARY)
    add_run(p_contact, "Facebook: ", name="Calibri", size_pt=9.5, color=COLOR_MUTED)
    add_run(p_contact, "fb.com/parungao.joshua.ople", name="Calibri", size_pt=9.5, color=COLOR_ACCENT)
    add_run(p_contact, " • Credly Transcript & Verified Badges: ", name="Calibri", size_pt=9.5, color=COLOR_MUTED)
    add_run(p_contact, "credly.com/users/joshua-parungao.ople", name="Calibri", size_pt=9.5, color=COLOR_ACCENT)

    # Divider line
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(0)
    p_div.paragraph_format.space_after = Pt(8)
    add_bottom_border(p_div, color_hex="1A365D", sz="16")

    # CURRICULUM VITAE OVERVIEW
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

    # EDUCATION & ACADEMIC HONORS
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

    # INDUSTRY CERTIFICATIONS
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

    # PROFESSIONAL EXPERIENCE & APPRENTICESHIP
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

    # FEATURED SYSTEMS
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

    # COMPREHENSIVE SKILLS TABLE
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

    # CHARACTER REFERENCES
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

    # Save files
    os.makedirs("public", exist_ok=True)
    doc.save("public/Joshua_O_Parungao_CV.docx")
    doc.save("public/cv.docx")
    doc.save("Joshua_O_Parungao_CV.docx")
    if os.path.exists("dist"):
        doc.save("dist/Joshua_O_Parungao_CV.docx")
        doc.save("dist/cv.docx")
    print("CV docx successfully generated.")

if __name__ == "__main__":
    build_resume()
    build_cv()
