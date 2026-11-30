import React from 'react';

export function NavbarMenuItem({ item, isActive, onClick }) {
  return (
    <a
      href={item.href}
      className={`portfolio-nav-link ${isActive ? 'active' : ''} ${item.external ? 'text-warning fw-bold' : ''}`}
      onClick={onClick}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
    >
      {item.label}
    </a>
  );
}
