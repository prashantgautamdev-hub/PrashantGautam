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
  const isHome = activeSection === 'home';
  const navItems = isHome ? HOME_NAV_ITEMS : NAV_ITEMS;
  const [activeHash, setActiveHash] = useState(
    window.location.hash.slice(1) || 'home'
  );

  useEffect(() => {
    const handleHashChange = () =>
      setActiveHash(window.location.hash.slice(1) || 'home');
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" aria-label="Prashant Gautam home">
          <PGLogo />
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={
                (isHome ? activeHash : activeSection) === item.id
                  ? 'location'
                  : undefined
              }
            >
              {item.label === 'Who We Help' ? 'Who I Help' : item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="button-primary header-cta"
          onClick={() => onOpenInquiry("Let's talk")}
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
                aria-current={
                  (isHome ? activeHash : activeSection) === item.id
                    ? 'location'
                    : undefined
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label === 'Who We Help' ? 'Who I Help' : item.label}
              </a>
            ))}
            <button
              type="button"
              className="button-primary"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry("Let's talk");
              }}
            >
              Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
