import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS, ServiceCategory } from '../data/agencyData';
import { PGLogo } from './PGLogo';

interface FooterProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function Footer({ onOpenInquiry }: FooterProps) {
  return (
    <footer id="contact" className="bg-bg-surface text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        {/* Top Conversion Banner inside Footer */}
        <div
          data-reveal
          className="pb-12 mb-12 border-b border-border-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="flex flex-col gap-2 max-w-xl">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
              Ready to Get More Customers?
            </p>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.025em] font-bold text-white text-balance">
              Let&apos;s Build Your Website &amp; Digital Growth System.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-bright text-white px-6 py-3.5 rounded-lg text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry('Project Consultation')}
              className="inline-flex items-center justify-center gap-2 bg-bg-base border border-border-strong hover:border-accent-bright text-white px-6 py-3.5 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Footer Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left: PG Logo | Prashant Gautam — Digital Growth */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <PGLogo subtitle="Digital Growth" />
            <p className="text-[14px] leading-[22px] text-text-muted max-w-sm">
              {BRAND_INFO.tagline} Fast websites, e-commerce stores, Google
              Business Profile setup, and WhatsApp automation by{' '}
              {BRAND_INFO.name}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-9 h-9 rounded-lg bg-bg-base border border-border-subtle hover:border-accent-bright text-text-muted hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-9 h-9 rounded-lg bg-bg-base border border-border-subtle hover:border-accent-bright text-text-muted hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp direct chat"
                className="w-9 h-9 rounded-lg bg-bg-base border border-border-subtle hover:border-accent-bright text-text-muted hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Middle: Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[14px] text-text-muted hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Direct Contact */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 text-left text-[14px] text-text-muted hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm"
              >
                <Phone
                  className="w-4 h-4 text-accent-bright shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{BRAND_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BRAND_INFO.emailHref}
                className="inline-flex items-center gap-2.5 text-left text-[14px] text-text-muted hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm"
              >
                <Mail
                  className="w-4 h-4 text-accent-bright shrink-0"
                  aria-hidden="true"
                />
                <span className="break-all">{BRAND_INFO.email}</span>
              </a>

              <a
                href={BRAND_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[14px] text-text-muted hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm"
              >
                <Linkedin
                  className="w-4 h-4 text-accent-bright shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{BRAND_INFO.linkedinLabel}</span>
              </a>

              <a
                href={BRAND_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[14px] text-text-muted hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm"
              >
                <Github
                  className="w-4 h-4 text-accent-bright shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{BRAND_INFO.githubLabel}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-text-subtle">
          <p>{BRAND_INFO.copyright}</p>
          <p>{BRAND_INFO.fullName}</p>
        </div>
      </div>
    </footer>
  );
}
