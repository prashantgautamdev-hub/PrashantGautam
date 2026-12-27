import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, ServiceCategory } from '../data/agencyData';

interface ContactPageProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function ContactPage({ onOpenInquiry }: ContactPageProps) {
  return (
    <section className="bg-bg-base py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:px-6">
        <div data-reveal className="flex max-w-3xl flex-col gap-4">
          <span className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
            Contact
          </span>
          <h1 className="font-display text-[36px] leading-[44px] font-extrabold tracking-[-0.03em] text-white text-balance md:text-[52px] md:leading-[60px]">
            Let&apos;s Talk About Your Project
          </h1>
          <p className="max-w-2xl text-[16px] leading-[27px] text-text-muted">
            Tell me what you&apos;re building or what your business needs. Reach
            out directly or send a project inquiry.
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 gap-5 md:grid-cols-3">
          <a
            data-reveal
            href={BRAND_INFO.phoneHref}
            className="group flex items-start gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6 transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-white">
                Call
              </span>
              <span className="text-[14px] text-text-muted">
                {BRAND_INFO.phoneDisplay}
              </span>
            </span>
          </a>

          <a
            data-reveal
            href={BRAND_INFO.emailHref}
            className="group flex items-start gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6 transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-white">
                Email
              </span>
              <span className="break-all text-[14px] text-text-muted">
                {BRAND_INFO.email}
              </span>
            </span>
          </a>

          <a
            data-reveal
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6 transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-white">
                WhatsApp
              </span>
              <span className="text-[14px] text-text-muted">
                Chat directly
              </span>
            </span>
          </a>
        </div>

        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:flex-row sm:items-center md:p-8"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-[20px] font-bold text-white">
              Prefer to send your project details?
            </h2>
            <p className="text-[14px] leading-[23px] text-text-muted">
              Share what you need and choose the service you&apos;re interested
              in.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenInquiry('Contact Page Inquiry')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span>Send an Inquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
