import React, { useState, useEffect } from 'react';
import {
  FiHome,
  FiBriefcase,
  FiGrid,
  FiTerminal,
  FiMail,
  FiAward
} from 'react-icons/fi';

const navItems = [
  { name: 'Home', href: '#home', icon: FiHome },
  { name: 'Experience', href: '#experience', icon: FiGrid },
  { name: 'Projects', href: '#projects', icon: FiBriefcase },
  { name: 'Certificates', href: '#certificates', icon: FiTerminal }, 
  { name: 'Contact', href: '#contact', icon: FiMail },
];

export default function FloatingNav() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.slice(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <nav className="flex items-center gap-2 p-2 rounded-full border border-neutral-200 bg-white/90 backdrop-blur-xl shadow-lg shadow-neutral-200/70">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.href.slice(1);

          return (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => scrollTo(e, item.href)}
              title={item.name}
              className={`relative flex items-center justify-center w-12 h-12 rounded-[16px] transition-all duration-300 ${
                isActive
                  ? 'bg-blue-50 border border-blue-300 text-blue-600 shadow-sm'
                  : 'bg-neutral-100 border border-neutral-200/80 text-neutral-500 hover:bg-neutral-200/70 hover:text-neutral-900 hover:border-neutral-300'
              }`}
            >
              <Icon className="text-xl" />
            </a>
          );
        })}
      </nav>
    </div>
  );
}
