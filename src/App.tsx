import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, ServiceCategory } from './data/agencyData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AudienceSection } from './components/AudienceSection';
import { ProcessSection } from './components/ProcessSection';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState('New Project Inquiry');
  const [inquiryService, setInquiryService] =
    useState<ServiceCategory>('Website Development');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    if (elements.length === 0) return;

    const revealAll = () => {
      elements.forEach((element) => {
        element.dataset.revealed = 'true';
      });
    };

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleOpenInquiry = useCallback(
    (context = 'New Project Inquiry', defaultService?: ServiceCategory) => {
      setInquiryContext(context);
      if (defaultService) {
        setInquiryService(defaultService);
      }
      setInquiryOpen(true);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-bg-base text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bg-surface focus:px-4 focus:py-3 focus:text-white focus:ring-2 focus:ring-accent-bright"
      >
        Skip to content
      </a>
      <Header
        activeSection={activeSection}
        onOpenInquiry={handleOpenInquiry}
      />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero onOpenInquiry={handleOpenInquiry} />
        <ServicesSection onOpenInquiry={handleOpenInquiry} />
        <ProjectsSection onOpenInquiry={handleOpenInquiry} />
        <AudienceSection />
        <ProcessSection onOpenInquiry={handleOpenInquiry} />
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        contextLabel={inquiryContext}
        defaultService={inquiryService}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
