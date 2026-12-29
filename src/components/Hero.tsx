import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { BRAND_INFO, ServiceCategory } from '../data/agencyData';

const InteractiveLaptop3D = lazy(() =>
  import('./InteractiveLaptop3D').then((module) => ({
    default: module.InteractiveLaptop3D,
  }))
);

function DeferredLaptopPreview() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [loadInteractivePreview, setLoadInteractivePreview] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobile(mobileQuery.matches);
    updateViewport();
    mobileQuery.addEventListener('change', updateViewport);

    if (!mobileQuery.matches) {
      if (!('IntersectionObserver' in window)) {
        setLoadInteractivePreview(true);
      } else if (previewRef.current) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setLoadInteractivePreview(true);
              observer.disconnect();
            }
          },
          { rootMargin: '200px' }
        );
        observer.observe(previewRef.current);
        return () => {
          observer.disconnect();
          mobileQuery.removeEventListener('change', updateViewport);
        };
      }
    }

    return () => mobileQuery.removeEventListener('change', updateViewport);
  }, []);

  return (
    <div ref={previewRef} className="relative w-full h-full">
      {loadInteractivePreview ? (
        <Suspense
          fallback={<div className="w-full h-full animate-pulse bg-white/40" />}
        >
          <InteractiveLaptop3D />
        </Suspense>
      ) : (
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="laptop-fallback" aria-hidden="true">
            <div className="mb-5 flex items-center justify-between border-b border-[#353535] pb-3">
              <span className="text-sm font-bold text-white">PG Digital</span>
              <span className="h-2 w-14 rounded-full bg-[#f20d1a]" />
            </div>
            <div className="space-y-3">
              <div className="h-3 w-3/4 rounded bg-[#e6e6e6]" />
              <div className="h-3 w-1/2 rounded bg-[#777777]" />
              <div className="mt-5 h-24 rounded-md bg-gradient-to-br from-[#f20d1a] to-[#2a0d10] sm:h-32" />
            </div>
          </div>
          <div className="absolute bottom-[13%] h-3 w-[78%] max-w-[430px] -skew-x-12 rounded-b-xl border border-white/80 bg-gradient-to-b from-[#d8d8d4] to-[#a5a6aa]" aria-hidden="true" />
          {isMobile && (
            <button
              type="button"
              onClick={() => setLoadInteractivePreview(true)}
              className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white shadow-md"
            >
              Explore the 3D laptop
            </button>
          )}
        </div>
      )}
    </div>
  );
}

interface HeroProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section id="home" className="hero-section">
      <div className="site-container hero-layout">
        <div data-reveal className="hero-copy">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            Available for select projects
          </div>
          <h1 className="hero-title">
            Building Digital Experiences That Help Businesses <em>Grow.</em>
          </h1>
          <p className="hero-description">
            I&apos;m Prashant Gautam, a website developer and digital growth
            partner helping businesses establish a powerful online presence
            through modern websites and smart digital solutions.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="button-primary"
              onClick={() => onOpenInquiry("Let's work together")}
            >
              Let&apos;s Work Together <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <a className="button-secondary" href="/projects">
              Explore My Work <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span>Find me on</span>
            <a href={BRAND_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <Linkedin size={14} aria-hidden="true" /> LinkedIn
            </a>
            <a href={BRAND_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github size={14} aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
        <div data-reveal className="hero-visual" aria-label="Interactive 3D laptop preview">
          <div className="laptop-frame">
            <DeferredLaptopPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
