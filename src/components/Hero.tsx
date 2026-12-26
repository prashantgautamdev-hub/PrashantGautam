import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO, ServiceCategory } from '../data/agencyData';
import { InteractiveLaptop3D } from './InteractiveLaptop3D';

interface HeroProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-bg-base text-white pt-12 md:pt-16 pb-16 md:pb-24 overflow-hidden border-b border-border-subtle"
    >
      {/* Subtle ambient neon red glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 relative z-10">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <p className="text-[13px] font-semibold tracking-wider text-accent-bright uppercase">
            {BRAND_INFO.badge}
          </p>

          <h1 className="font-display text-[36px] leading-[44px] md:text-[52px] md:leading-[60px] tracking-[-0.03em] font-extrabold text-white text-balance">
            Helping Local Businesses{' '}
            <span className="text-accent-bright">Grow Online.</span>
          </h1>

          <p className="font-body text-[16px] leading-[27px] text-text-muted max-w-xl text-pretty">
            {BRAND_INFO.heroSubheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenInquiry('Start Your Project')}
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-bright active:scale-[0.98] text-white transition-all duration-200 px-6 py-3.5 rounded-lg text-[14px] font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-bg-surface text-white border border-border-strong hover:border-accent-bright transition-colors duration-200 px-6 py-3.5 rounded-lg text-[14px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              <span>View Services</span>
            </a>
          </div>

          {/* Direct quick WhatsApp contact line (clean unboxed metadata) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-[13px] text-text-muted">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MessageCircle
                className="w-4 h-4 text-accent-bright"
                aria-hidden="true"
              />
              <span className="tabular-nums">{BRAND_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>{BRAND_INFO.role}</span>
          </div>
        </div>

        {/* Right Column: Interactive 3D Rotatable PG Laptop */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden border border-border-subtle bg-bg-base aspect-[16/10] shadow-2xl shadow-accent/15">
            {/* Matching deep matte black studio surface + subtle neon red glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 64% 58% at 50% 48%, rgba(229, 9, 20, 0.22) 0%, rgba(100, 10, 16, 0.14) 44%, rgba(10, 10, 10, 0.98) 82%), linear-gradient(180deg, #0A0A0A 0%, #0E0E0E 74%, #141414 100%)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] border-t border-white/[0.04]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(28, 10, 12, 0.22) 0%, rgba(10, 10, 10, 0.95) 100%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 w-full h-full">
              <InteractiveLaptop3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
