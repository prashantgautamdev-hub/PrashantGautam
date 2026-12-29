import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
  const [currentAnchor, setCurrentAnchor] = useState('home');
  const isHome = activeSection === 'home';
  const navItems = isHome ? HOME_NAV_ITEMS : NAV_ITEMS;

  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return;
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
  }, [isHome]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeItem = (id: string) =>
    isHome ? currentAnchor === id : activeSection === id;
  const openInquiry = () => {
    setMobileMenuOpen(false);
    onOpenInquiry("Let's talk");
  };

  return (
    <header className={`site-header${isHome ? ' cinematic-header' : ''}`}>
      <div className={`site-header-inner${isHome ? ' cinematic-header-inner' : ''}`}>
        <a href="/" aria-label="Prashant Gautam home">
          <PGLogo />
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeItem(item.id) ? 'location' : undefined}
            >
              {item.label === 'Who We Help' ? 'Who I Help' : item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="button-primary header-cta"
          onClick={openInquiry}
        >
          Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="mobile-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="mobile-panel" id="mobile-navigation">
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={activeItem(item.id) ? 'location' : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label === 'Who We Help' ? 'Who I Help' : item.label}
              </a>
            ))}
            <button type="button" className="button-primary" onClick={openInquiry}>
              Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
