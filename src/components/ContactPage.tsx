import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, ServiceCategory } from '../data/agencyData';

interface ContactPageProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function ContactPage({ onOpenInquiry }: ContactPageProps) {
  return (
    <section className="contact-hero">
      <div className="site-container">
        <div className="contact-layout">
          <div data-reveal>
            <span className="eyebrow">Contact / Your next move</span>
            <h1 className="section-title">Let&apos;s make something meaningful.</h1>
            <p className="contact-copy">
              Have a project in mind, or simply want to explore what&apos;s
              possible? Tell me a little about your business and we&apos;ll take
              it from there.
            </p>
          </div>
          <div data-reveal className="contact-details">
            <a className="contact-detail" href={BRAND_INFO.emailHref}>
              <Mail size={18} aria-hidden="true" />
              <span>Email</span> {BRAND_INFO.email}
            </a>
            <a className="contact-detail" href={BRAND_INFO.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              <span>Phone</span> {BRAND_INFO.phoneDisplay}
            </a>
            <a
              className="contact-detail"
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp</span> Start a direct conversation
            </a>
          </div>
        </div>
        <div data-reveal className="contact-action">
          <p>Have a project to discuss? Share the details with me.</p>
          <button
            type="button"
            className="button-primary"
            onClick={() => onOpenInquiry('Contact page inquiry')}
          >
            Send a project inquiry <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
