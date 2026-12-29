import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Mail } from 'lucide-react';
import { BRAND_INFO } from '../data/agencyData';
import businessWebsiteImage from '../assets/images/portfolio_business_web_1798317736205.jpg';
import ecommerceImage from '../assets/images/portfolio_ecommerce_1798317736843.jpg';
import devicesImage from '../assets/images/hero_devices_mockup_1798317734724.jpg';

const InteractiveLaptop3D = lazy(() =>
  import('./InteractiveLaptop3D').then((module) => ({
    default: module.InteractiveLaptop3D,
  }))
);

interface CinematicHomeProps {
  onOpenInquiry: (context?: string) => void;
}

const NAV_SECTIONS = [
  { number: '01', title: 'Business website', type: 'Website development', image: businessWebsiteImage },
  { number: '02', title: 'E-commerce store', type: 'E-commerce', image: ecommerceImage },
];

const SKILLS = [
  'AI / machine learning',
  'Website development',
  'E-commerce',
  'Digital growth',
  'Business automation',
];

function HeroLaptop() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobile(mobileQuery.matches);
    updateViewport();
    mobileQuery.addEventListener('change', updateViewport);

    if (mobileQuery.matches) {
      return () => mobileQuery.removeEventListener('change', updateViewport);
    }

    const host = hostRef.current;
    if (!host || !('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return () => mobileQuery.removeEventListener('change', updateViewport);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: '100px' });
    observer.observe(host);
    return () => {
      observer.disconnect();
      mobileQuery.removeEventListener('change', updateViewport);
    };
  }, []);

  return (
    <div ref={hostRef} className="hero-laptop-stage">
      {shouldLoad ? (
        <Suspense fallback={<div className="laptop-loading" aria-hidden="true" />}>
          <InteractiveLaptop3D />
        </Suspense>
      ) : (
        <div className="laptop-still">
          <div className="laptop-still-screen" aria-hidden="true">
            <header><span>PRASHANT / AI LAB</span><small>workspace · notebook-01</small></header>
            <div className="laptop-still-console">
              <div className="laptop-still-code"><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="laptop-still-chart"><span>MODEL / TRAINING SIGNAL</span><b>validation loss&nbsp; 0.084</b><i /></div>
            </div>
          </div>
          <div className="laptop-still-base" aria-hidden="true" />
          {isMobile && <button type="button" onClick={() => setShouldLoad(true)}>Load interactive 3D model</button>}
        </div>
      )}
    </div>
  );
}

export function CinematicHome({ onOpenInquiry }: CinematicHomeProps) {
  return (
    <div className="cinematic-home">
      <section id="home" className="cinema-hero" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true" />
        <HeroLaptop />
        <div className="hero-copy">
          <p className="eyebrow"><span /> AI / ML STUDENT &amp; DEVELOPER</p>
          <h1 id="hero-title">Prashant<br /><em>Gautam</em></h1>
          <p className="hero-tagline">Building ideas through technology.</p>
          <a className="text-link" href="#about">Discover my work <ArrowDown size={15} /></a>
        </div>
        <div className="hero-caption" aria-hidden="true">
          <span>INDEPENDENT THINKING</span>
          <span>DESIGNED FOR WHAT&apos;S NEXT</span>
        </div>
        <span className="hero-index">01 — 06</span>
      </section>

      <section id="about" className="editorial-section about-section">
        <div className="section-index">01 / ABOUT</div>
        <div className="about-layout">
          <div className="about-visual">
            <div className="about-frame">
              <img src={devicesImage} alt="A digital workspace across connected devices" loading="lazy" />
              <span className="image-note">DIGITAL WORLDS, BUILT WITH INTENT</span>
            </div>
            <span className="about-orbit" aria-hidden="true" />
          </div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Curiosity first.<br /><em>Technology in motion.</em></h2>
            <p>I&apos;m Prashant Gautam, an AI/ML student, developer, and technology enthusiast interested in how thoughtful technology can make ideas useful. I build modern websites and digital growth systems for local businesses, and keep exploring what machine learning can make possible.</p>
            <a className="text-link" href="/services">Explore what I build <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section id="projects" className="editorial-section projects-section">
        <div className="section-heading" data-reveal>
          <div>
            <div className="section-index">02 / SELECTED WORK</div>
            <h2>Ideas, made <em>tangible.</em></h2>
          </div>
          <p>Two demo concepts exploring clear, responsive digital experiences. These are concepts—not client project claims.</p>
        </div>
        <div className="project-list">
          {NAV_SECTIONS.map((project, index) => (
            <article className={`project-row ${index % 2 ? 'project-reverse' : ''}`} key={project.number} data-reveal>
              <div className="project-image">
                <img src={project.image} alt={`${project.title} demo concept`} loading="lazy" />
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-copy">
                <p className="eyebrow">{project.type} · DEMO CONCEPT</p>
                <h3>{project.title}</h3>
                <p>{index === 0
                  ? 'A focused business website concept, designed to make services easy to understand and the next step easy to find.'
                  : 'An online store concept shaped around product discovery and a clean, responsive shopping experience.'}</p>
                <a className="text-link" href="/projects">View project notes <ArrowUpRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="research" className="editorial-section research-section">
        <div className="section-index">03 / AI &amp; EXPLORATION</div>
        <div className="research-layout">
          <h2>Learning how<br />machines <em>learn.</em></h2>
          <div className="research-copy" data-reveal>
            <p className="eyebrow">A STUDENT&apos;S NOTEBOOK</p>
            <p>AI and machine learning are areas I&apos;m studying and exploring. This space is for questions, experiments, and ideas in progress—not a list of claimed publications.</p>
            <div className="research-topics">
              <span>Artificial intelligence</span>
              <span>Machine learning</span>
              <span>Technology exploration</span>
            </div>
          </div>
        </div>
        <div className="research-coordinate" aria-hidden="true">IN PROGRESS&nbsp; / &nbsp;ALWAYS LEARNING</div>
      </section>

      <section id="skills" className="editorial-section skills-section">
        <div className="section-index">04 / FIELDS OF INTEREST</div>
        <div className="skills-layout">
          <div>
            <p className="eyebrow">TOOLS &amp; CURIOSITY</p>
            <h2>What I&apos;m<br /><em>working with.</em></h2>
          </div>
          <ol className="skills-list">
            {SKILLS.map((skill, index) => (
              <li key={skill} data-reveal>
                <span>0{index + 1}</span><strong>{skill}</strong><ArrowUpRight size={17} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-topline"><span>05 / CONTACT</span><span>OPEN TO GOOD IDEAS</span></div>
        <p className="eyebrow">LET&apos;S MAKE SOMETHING MATTER</p>
        <h2>Have an idea?<br /><em>Let&apos;s talk.</em></h2>
        <div className="contact-actions">
          <a className="contact-email" href={BRAND_INFO.emailHref}>{BRAND_INFO.email}<ArrowUpRight size={18} /></a>
          <button type="button" className="text-link" onClick={() => onOpenInquiry('New Project Inquiry')}>Start a project <ArrowUpRight size={15} /></button>
        </div>
        <div className="contact-footer">
          <a href={BRAND_INFO.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>
          <a href={BRAND_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer"><Mail size={16} /> LinkedIn</a>
          <span>{BRAND_INFO.copyright}</span>
        </div>
      </section>
    </div>
  );
}
