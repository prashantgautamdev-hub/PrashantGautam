import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, ServiceCategory } from '../data/agencyData';
import { PGLogo } from './PGLogo';

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface HeaderProps {
  activeSection: string;
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function Header({ activeSection, onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = activeSection === 'home' ? HOME_NAV_ITEMS : NAV_ITEMS;
  const [currentAnchor, setCurrentAnchor] = useState('home');

  useEffect(() => {
    if (activeSection !== 'home' || !('IntersectionObserver' in window)) return;
    const sections = HOME_NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setCurrentAnchor(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.35] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [activeSection]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className={`sticky top-0 z-40 bg-bg-base/95 backdrop-blur-sm border-b border-border-subtle ${activeSection === 'home' ? 'cinematic-header' : ''}`}>
      <div className={`max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-8 ${activeSection === 'home' ? 'cinematic-header-inner' : ''}`}>
        {/* Zone 1: Minimalist PG monogram & single-line brand name */}
        <a
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-lg shrink-0"
        >
          <PGLogo />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === 'home'
              ? currentAnchor === item.id
              : activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`text-[14px] font-medium pb-1 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm ${
                  isActive
                    ? 'text-white border-accent'
                    : 'text-text-muted border-transparent hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('New Project Inquiry')}
            className="hidden sm:inline-flex items-center justify-center bg-accent hover:bg-accent-bright text-white px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            Start Your Project
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-bg-surface text-white border border-border-subtle hover:border-accent transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-bg-surface border-t border-border-subtle px-4 py-6">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-4 max-w-7xl mx-auto"
          >
            {navItems.map((item) => {
              const isActive = activeSection === 'home'
                ? currentAnchor === item.id
                : activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-[15px] font-semibold py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm ${
                    isActive
                      ? 'text-accent-bright'
                      : 'text-white hover:text-accent-bright'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry('New Project Inquiry');
              }}
              className="mt-2 inline-flex items-center justify-center bg-accent hover:bg-accent-bright text-white px-5 py-3 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer"
            >
              Start Your Project
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
