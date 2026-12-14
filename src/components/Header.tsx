import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTapeAudio } from '../hooks/useTapeAudio';
import { SNAPPY } from '../lib/motion';

const NAV_ITEMS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'Story', href: '#story', id: 'story' },
  { label: 'Beyond', href: '#beyond', id: 'beyond' },
  { label: 'Social', href: '#social', id: 'social' },
  { label: 'About', href: '#about', id: 'about' },
];

const SHOW_AVAILABILITY = true;

export const Header: React.FC = () => {
  const { playMechanicalClick } = useTapeAudio();
  const [activeSection, setActiveSection] = useState<string>('top');
  const [onDark, setOnDark] = useState<boolean>(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      // The footer is dark: switch the frosted bar to match while it sits behind the header
      const footer = document.getElementById('contact');
      setOnDark(!!footer && footer.getBoundingClientRect().top <= 64);

      // The active section is the last one whose top edge has passed 35% of the viewport.
      const marker = window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= marker) current = item.id;
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const handleNavClick = (href: string) => {
    playMechanicalClick();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      {/* Frosted bar: fades in once the page scrolls so headings never collide with the logo */}
      <div
        aria-hidden
        className={`absolute inset-0 backdrop-blur-xl border-b transition-[opacity,background-color,border-color] duration-300 ${
          onDark ? 'bg-[#181615]/80 border-white/10' : 'bg-[#F7F5F0]/75 border-[#E3DFD5]/80'
        } opacity-100`}
      />

      <div className="relative px-4 sm:px-8 py-3 sm:py-4 flex justify-center">
        <div className="w-full max-w-7xl flex items-center justify-between gap-3 pointer-events-auto">
          {/* Left: logo + name */}
          <button
            onClick={() => handleNavClick('#top')}
            className="group flex items-center gap-2.5 shrink-0 transition-transform active:scale-95"
            aria-label={`${PERSONAL_INFO.name} — back to top`}
          >
            <div className="w-8 h-8 rounded-lg bg-[#272635] flex items-center justify-center p-1.5 shadow-sm border border-black/10">
              <svg viewBox="0 0 24 24" className="w-full h-full text-white fill-none stroke-current" strokeWidth="2" aria-hidden>
                <rect x="2" y="5" width="20" height="14" rx="2" fill="#3A3875" stroke="#FFFFFF" />
                <circle cx="8" cy="12" r="2" fill="#FFFFFF" />
                <circle cx="16" cy="12" r="2" fill="#FFFFFF" />
                <rect x="10" y="11" width="4" height="2" fill="#FFFFFF" />
              </svg>
            </div>
            <span className={`hidden md:inline font-sans font-semibold text-base tracking-tight group-hover:text-cassette-orange transition-colors whitespace-nowrap ${onDark ? 'text-[#FAF7F0]' : 'text-[#161616]'}`}>
              {PERSONAL_INFO.name}
            </span>
          </button>

          {/* Center: nav pill with a sliding active indicator */}
          <nav
            aria-label="Primary navigation"
            className="hero-nav flex items-center p-1 bg-[#F5F3EF]/90 backdrop-blur-md border border-[#E3DFD5] rounded-full shadow-paper-sm text-xs font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-2.5 sm:px-4 py-1.5 rounded-full transition-colors duration-200 ${
                    isActive ? 'text-white font-semibold' : 'text-[#6B6860] hover:text-[#161616]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[#111111] shadow-sm"
                      transition={SNAPPY}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: availability badge (collapses to a dot on small screens) */}
          {SHOW_AVAILABILITY && <a
            href={`mailto:${PERSONAL_INFO.email}`}
            onClick={playMechanicalClick}
            aria-label="Open for work — send an email"
            className="shrink-0 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F3EF]/90 backdrop-blur-md border border-[#E3DFD5] shadow-paper-sm text-xs font-medium text-[#161616] hover:border-emerald-500 transition-colors duration-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="hidden lg:inline font-sans text-xs text-[#444] font-medium">Open for work</span>
          </a>}
        </div>
      </div>
    </header>
  );
};
