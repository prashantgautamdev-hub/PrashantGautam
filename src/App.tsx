import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { NAV_ITEMS, ServiceCategory } from './data/agencyData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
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
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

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

  const handleCopyContact = useCallback((label: string, value: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(() => setToastMessage(`${label} copied: ${value}`))
        .catch(() => setToastMessage(`${label}: ${value}`));
    } else {
      setToastMessage(`${label}: ${value}`);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-bg-base text-text-primary">
      <Header
        activeSection={activeSection}
        onOpenInquiry={handleOpenInquiry}
      />

      <main className="flex-1">
        <Hero onOpenInquiry={handleOpenInquiry} />
        <ServicesSection onOpenInquiry={handleOpenInquiry} />
        <AudienceSection />
        <ProcessSection onOpenInquiry={handleOpenInquiry} />
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
        onCopyContact={handleCopyContact}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        contextLabel={inquiryContext}
        defaultService={inquiryService}
        onClose={() => setInquiryOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-bg-surface text-white border border-border-strong shadow-xl rounded-full px-4 py-2.5 flex items-center gap-2 text-[13px] font-medium whitespace-nowrap"
        >
          <Check
            className="w-4 h-4 text-accent-bright shrink-0"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
