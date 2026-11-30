import React from 'react';
import { ExperienceDetails } from './ExperienceDetails';
import { ExperienceCard } from './ExperienceCard';
import './work-experience.css';

export function WorkExperienceSection() {
  const experiences = [
    {
      title: 'Full-Stack Developer, IT Hardware Specialist & Creative Artist',
      company: 'Freelance & Production Deployments',
      duration: '2024 – Present',
      bullets: [
        'Architected and deployed full-scale production Cloud POS & ERP (Arunafeltz) and 3-App LAN pharmacy suite (MedC); actively developing O\'Clear Dental Clinic Practice Management, POS & Patient Portal (Ongoing Development).',
        'Assembled, diagnosed, repaired, and formatted desktop computers, laptops, and peripheral hardware.',
        'Installed, configured, and maintained CCTV surveillance systems, security setups, and workstations.',
        'Troubleshot and serviced office printers, continuous ink systems, and network print servers.',
        'Engineered local area networks (LAN), Wi-Fi routers, structured cabling, and switch configurations.',
        'Delivered bespoke branding, multimedia designs, vector logos, and advertising collaterals for diverse commercial clients.'
      ],
      tags: ['Cloud POS / ERP', "O'Clear Dental (Ongoing)", 'LAN & Wi-Fi Setup', 'Computer & Laptop Repair', 'CCTV Systems', 'Printer Service']
    },
    {
      title: 'Student Apprentice',
      company: 'Office of the Management Information Systems and Services (OMISS)',
      duration: 'August 2024 – Present',
      bullets: [
        'Provided technical support in setting up and maintaining network infrastructure.',
        'Diagnosed and repaired hardware and software issues on computers.',
        'Maintained and troubleshot office printers and related peripherals.',
        'Assisted the IT team in day-to-day operations to ensure smooth system performance.',
        'Developed and deployed a webapp for UA Mesh registration.'
      ],
      tags: ['Network Infrastructure', 'Hardware & OS Repairs', 'Printers & Peripherals', 'UA Mesh Webapp', 'IT Support']
    },
    {
      title: 'Graphic Artist',
      company: 'MTC Ads and General Merchandise',
      duration: 'March 2024 – July 2024',
      bullets: [
        'Created designs for logos, stickers, marketing materials, and social media content.',
        'Developed layouts for advertisements, brochures, and other promotional materials.'
      ],
      tags: ['Logo Design', 'Stickers & Decals', 'Marketing Materials', 'Brochures & Ads']
    },
    {
      title: 'Graphic Artist',
      company: 'Topbright Soap Manufacturing OPC',
      duration: 'February 2023 – February 2024',
      bullets: [
        'Developed new and unique design concepts for product packaging and promotions.',
        'Troubleshot basic IT issues including printers, CCTV systems, and workstations.',
        'Presented design concepts and implemented feedback-based revisions.',
        'Managed multiple projects under tight deadlines.'
      ],
      tags: ['Packaging Design', 'IT Troubleshooting', 'CCTV & Workstations', 'Project Management']
    },
    {
      title: 'Photographer / Graphic Artist / Editor',
      company: 'Cabalen Basketball Association',
      duration: '2022 – February 2023',
      bullets: [
        'Captured high-quality photos for branding and marketing purposes.',
        'Edited and enhanced images and videos for social media, websites, and events.',
        'Produced promotional videos, livestreams, and event coverage.'
      ],
      tags: ['Action Photography', 'Photo & Video Editing', 'Livestreaming', 'Event Coverage']
    }
  ];

  return (
    <section id="pastwork" className="work-experience-section">
      <h2 className="mb-3">Work Experience</h2>
      <ExperienceDetails />
      <div className="row g-3 mt-1">
        {experiences.map((exp, idx) => (
          <div key={idx} className={idx < 2 ? 'col-lg-6' : 'col-lg-4'}>
            <ExperienceCard
              title={exp.title}
              company={exp.company}
              duration={exp.duration}
              bullets={exp.bullets}
              tags={exp.tags}
              isFeatured={idx < 2}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default WorkExperienceSection;
