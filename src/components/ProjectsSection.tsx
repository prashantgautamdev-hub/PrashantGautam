import { ArrowRight } from 'lucide-react';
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
    <section
      id="projects"
      className="bg-bg-surface py-20 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
              Demo Projects
            </span>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[38px] md:leading-[46px] tracking-[-0.025em] font-bold text-white text-balance">
              A Preview of What I Can Build
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-text-muted max-w-md">
            These concept previews show examples of business websites and
            e-commerce experiences. Real client projects can be added here
            later.
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEMO_PROJECTS.map((project) => (
            <article
              key={project.title}
              data-reveal
              className="group overflow-hidden rounded-2xl border border-border-subtle bg-bg-base transition-colors duration-300 hover:border-accent/60"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-bg-elevated">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="1200"
                  height="896"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-bg-base/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  Demo concept
                </span>
              </div>

              <div className="flex flex-col gap-3 p-5 sm:p-6">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-accent-bright">
                  {project.category}
                </p>
                <h3 className="font-display text-[20px] leading-[28px] font-bold text-white">
                  {project.title}
                </h3>
                <p className="text-[14px] leading-[23px] text-text-muted">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-base p-6 sm:flex-row sm:items-center"
        >
          <p className="text-[14px] leading-[22px] text-text-muted">
            Need a website or online store for your business?
          </p>
          <button
            type="button"
            onClick={() => onOpenInquiry('Build a Similar Project')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
