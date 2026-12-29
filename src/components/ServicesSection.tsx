import {
  ArrowUpRight,
  Globe2,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { ServiceCategory, ServiceItem, SERVICES } from '../data/agencyData';

interface ServicesSectionProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

function ServiceIcon({ type }: { type: ServiceItem['icon'] }) {
  const iconProps = { size: 20, strokeWidth: 1.7, 'aria-hidden': true as const };
  switch (type) {
    case 'globe':
      return <Globe2 {...iconProps} />;
    case 'store':
      return <ShoppingBag {...iconProps} />;
    case 'map':
      return <MapPin {...iconProps} />;
    case 'whatsapp':
      return <MessageCircle {...iconProps} />;
    case 'automation':
      return <Sparkles {...iconProps} />;
  }
}

export function ServicesSection({ onOpenInquiry }: ServicesSectionProps) {
  return (
    <section id="services" className="section-shell">
      <div className="site-container">
        <div data-reveal className="section-heading">
          <div className="section-heading-copy">
            <span className="eyebrow">Services / What I do</span>
            <h1 className="section-title">Thoughtful digital tools for ambitious businesses.</h1>
          </div>
          <p className="section-intro">
            Clear, useful solutions that give people a better way to discover
            your business, trust what you do, and get in touch.
          </p>
        </div>
        <div className="services-list">
          {SERVICES.map((service) => (
            <article key={service.id} data-reveal className="service-row">
              <span className="service-number">{service.number}</span>
              <span className="service-mark">
                <ServiceIcon type={service.icon} />
              </span>
              <div>
                <h2 className="service-title">{service.title}</h2>
                <p className="service-description">{service.description}</p>
              </div>
              <button
                type="button"
                className="service-cta"
                onClick={() => onOpenInquiry(service.title, service.title)}
                aria-label={`Inquire about ${service.title}`}
              >
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
