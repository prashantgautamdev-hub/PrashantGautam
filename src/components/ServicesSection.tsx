import {
  ArrowRight,
  Check,
  Globe,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import {
  BRAND_INFO,
  ServiceCategory,
  ServiceItem,
  SERVICES,
} from '../data/agencyData';

interface ServicesSectionProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

function ServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  switch (type) {
    case 'globe':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'store':
      return <ShoppingBag className="w-5 h-5" aria-hidden="true" />;
    case 'map':
      return <MapPin className="w-5 h-5" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="w-5 h-5" aria-hidden="true" />;
    case 'automation':
      return <Zap className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ServicesSection({ onOpenInquiry }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-bg-base py-20 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
              What We Offer
            </span>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[38px] md:leading-[46px] tracking-[-0.025em] font-bold text-white text-balance">
              Digital Growth Services for Local Businesses
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-text-muted max-w-md">
            Practical websites and customer-generation systems built to deliver
            real inquiries, calls, and sales.
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              data-reveal
              className="h-full bg-bg-surface border border-border-subtle hover:border-accent/60 rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-accent-soft border border-accent/25 text-accent-bright flex items-center justify-center shrink-0">
                    <ServiceIcon type={service.icon} />
                  </div>
                  <span className="font-mono text-[12px] font-medium text-text-subtle tabular-nums">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[19px] leading-[26px] font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[23px] text-text-muted">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-2 pt-1">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13px] text-white/85"
                    >
                      <Check
                        className="w-4 h-4 text-accent-bright shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenInquiry(service.title, service.title)}
                className="inline-flex items-center gap-2 self-start text-[13px] font-semibold text-white hover:text-accent-bright transition-colors cursor-pointer whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm pt-2 border-t border-border-subtle w-full justify-between"
              >
                <span>Inquire about this service</span>
                <ArrowRight
                  className="w-4 h-4 text-accent-bright transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}

          {/* Balanced 6th card for custom inquiries */}
          <article
            data-reveal
            className="h-full bg-accent-soft/50 border border-accent/35 rounded-2xl p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-3">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
                Not Sure Where to Start?
              </p>
              <h3 className="font-display text-[22px] leading-[30px] font-bold text-white">
                Let&apos;s plan the right growth setup for your business.
              </h3>
              <p className="text-[14px] leading-[23px] text-text-muted">
                Chat directly with Prashant on WhatsApp to discuss your website,
                Google listing, or automation goals.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-bright text-white px-5 py-3 rounded-lg text-[14px] font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenInquiry('Free Consultation')}
                className="inline-flex items-center justify-center gap-2 bg-bg-surface border border-border-strong hover:border-white text-white px-5 py-3 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Send Inquiry Form</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
