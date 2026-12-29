import {
  GraduationCap,
  Scissors,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { AudienceItem, TARGET_AUDIENCE } from '../data/agencyData';

function AudienceIcon({ type }: { type: AudienceItem['icon'] }) {
  const props = { size: 23, strokeWidth: 1.6, 'aria-hidden': true as const };
  switch (type) {
    case 'retail':
      return <Store {...props} />;
    case 'restaurant':
      return <UtensilsCrossed {...props} />;
    case 'salon':
      return <Scissors {...props} />;
    case 'clinic':
      return <Stethoscope {...props} />;
    case 'coaching':
      return <GraduationCap {...props} />;
  }
}

export function AudienceSection() {
  return (
    <section id="who-we-help" className="section-shell surface">
      <div className="site-container">
        <div data-reveal className="section-heading">
          <div className="section-heading-copy">
            <span className="eyebrow">Who I help / Your next chapter</span>
            <h1 className="section-title">Made for the people behind local business.</h1>
          </div>
          <p className="section-intro">
            Your work is personal. Your online presence should feel that way,
            too—with the right tools for the way your customers find you.
          </p>
        </div>
        <div className="audience-grid">
          {TARGET_AUDIENCE.map((item) => (
            <article key={item.id} data-reveal className="audience-item">
              <span className="audience-icon">
                <AudienceIcon type={item.icon} />
              </span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
