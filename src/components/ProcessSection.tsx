import { ArrowUpRight, Code2, Palette, Smartphone, TrendingUp } from 'lucide-react';
import {
  PROCESS_STEPS,
  ServiceCategory,
  WHY_CHOOSE_ME,
  WhyChooseItem,
} from '../data/agencyData';

interface ProcessSectionProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

function WhyIcon({ type }: { type: WhyChooseItem['icon'] }) {
  const props = { size: 19, strokeWidth: 1.7, 'aria-hidden': true as const };
  switch (type) {
    case 'palette':
      return <Palette {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'trending':
      return <TrendingUp {...props} />;
  }
}

export function ProcessSection({ onOpenInquiry }: ProcessSectionProps) {
  return (
    <section id="process" className="section-shell">
      <div className="site-container">
        <div data-reveal className="section-heading">
          <div className="section-heading-copy">
            <span className="eyebrow">The process / Simple by design</span>
            <h1 className="section-title">Good work happens one clear step at a time.</h1>
          </div>
          <button
            type="button"
            className="button-primary"
            onClick={() => onOpenInquiry('Start with a discovery conversation')}
          >
            Start with a conversation <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="process-track">
          {PROCESS_STEPS.map((step) => (
            <article key={step.number} data-reveal className="process-step">
              <span className="process-marker">{step.number}</span>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <div className="why-block">
          <div data-reveal className="section-heading">
            <div className="section-heading-copy">
              <span className="eyebrow">How I work</span>
              <h2 className="section-title">A thoughtful partner, not another layer.</h2>
            </div>
          </div>
          <div className="why-grid">
            {WHY_CHOOSE_ME.map((item) => (
              <article key={item.id} data-reveal className="why-item">
                <span className="why-icon"><WhyIcon type={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
