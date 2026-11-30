import React from 'react';
import { EducationDetails } from './EducationDetails';
import { EducationCard } from './EducationCard';
import { portfolioConfig } from '../../config/portfolioConfig';
import './education.css';

export function EducationSection() {
  const { education } = portfolioConfig.author;

  return (
    <section id="education">
      <h2 className="mb-3">Education &amp; Academic Honors</h2>
      <EducationCard
        institution={education.institution}
        degree={education.degree}
        status={education.status}
        description={education.description}
        logoSrc="https://web.ua.edu.ph/wp-content/uploads/2024/09/ua-logo.png"
        fallbackLogo="/image/ua-logo-official.png"
        honors={[
          "President's Lister (PL) • 2nd Year, 1st Sem",
          "President's Lister (PL) • 2nd Year, 2nd Sem",
          "Dean's Lister (DL) • 3rd Year, 1st Sem"
        ]}
      />
      <EducationCard
        institution="St. Nicolas College of Business and Technology"
        degree="Information Technology Program"
        status="Prior Institution"
        description="Completed fundamental coursework in software logic, database concepts, and system architecture."
        logoSrc="https://snc.edu.ph/img/logo.png"
        honors={[
          "President's Lister (PL) • 1st Year, 1st Sem"
        ]}
      />
      <EducationDetails />
    </section>
  );
}

export default EducationSection;
