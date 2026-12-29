import { ArrowUpRight } from 'lucide-react';
import { ServiceCategory } from '../data/agencyData';
import businessWebsiteImage from '../assets/images/portfolio_business_web_1798317736205.jpg';
import ecommerceImage from '../assets/images/portfolio_ecommerce_1798317736843.jpg';

interface ProjectsSectionProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

const DEMO_PROJECTS = [
  {
    title: 'Business Website',
    category: 'Website Development',
    description:
      'A demo concept for a modern business website with clear services and customer-focused calls to action.',
    image: businessWebsiteImage,
    imageAlt: 'Business website demo concept displayed on a laptop',
  },
  {
    title: 'E-commerce Store',
    category: 'E-commerce Websites',
    description:
      'A demo concept for an online store with product discovery and a responsive shopping experience.',
    image: ecommerceImage,
    imageAlt: 'E-commerce store demo concept displayed across devices',
  },
];

export function ProjectsSection({ onOpenInquiry }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section-shell surface">
      <div className="site-container">
        <div data-reveal className="section-heading">
          <div className="section-heading-copy">
            <span className="eyebrow">Selected work / Concept studies</span>
            <h1 className="section-title">A glimpse of what we could make together.</h1>
          </div>
          <p className="section-intro">
            These are demo concepts created to show the kinds of thoughtful
            digital experiences I can build. No client work or results implied.
          </p>
        </div>
        <div className="project-grid">
          {DEMO_PROJECTS.map((project) => (
            <article key={project.title} data-reveal className="project-card">
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="1200"
                  height="896"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                <span className="project-concept">Demo concept</span>
              </div>
              <h2 className="project-title">{project.title}</h2>
              <p className="project-description">{project.description}</p>
            </article>
          ))}
        </div>
        <div data-reveal className="project-footer">
          <span>Have an idea for your business?</span>
          <button
            type="button"
            className="button-primary"
            onClick={() => onOpenInquiry('Build a similar project')}
          >
            Start a conversation <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
