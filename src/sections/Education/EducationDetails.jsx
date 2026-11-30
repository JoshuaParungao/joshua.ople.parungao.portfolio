import React from 'react';
import fmgesLogo from '../../assets/images/logos/logo fernando maria guerrero elementary school.png';

export function EducationDetails() {
  const schoolLogos = [
    { src: 'https://web.ua.edu.ph/wp-content/uploads/2024/09/ua-logo.png', alt: 'University of the Assumption', fallback: '/image/ua-logo-official.png' },
    { src: 'https://snc.edu.ph/img/logo.png', alt: 'SNC' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ73kVjMAXIFckRLB7rzkR9HhFrsI6xwbrzbQ&s', alt: 'School' },
    { src: 'https://www.arellano.edu.ph/images/Arellano_University_New_Logo.png', alt: 'Arellano University' },
    { src: 'https://shsmarianomarcosmemorialhs.unaux.com/wp-content/uploads/2021/06/cropped-logo2.png', alt: 'Mariano Marcos' },
    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8S3Qxf-ha1nQLLxwrqfSSyMPkRdP80221A&s', alt: 'School 6' },
    { src: fmgesLogo, alt: 'Paaralang Fernando Ma. Guerrero (FMGES)', fallback: '/image/logo fernando maria guerrero elementary school.png' }
  ];

  return (
    <div className="education-details">
      <div className="school-logos-container my-4">
        <div className="school-logos">
          {schoolLogos.map((s, idx) => (
            <img
              key={idx}
              src={s.src}
              alt={s.alt}
              onError={(e) => {
                if (s.fallback) e.currentTarget.src = s.fallback;
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default EducationDetails;
