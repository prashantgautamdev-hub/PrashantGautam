import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, ServiceCategory } from '../data/agencyData';
import businessWebsiteImage from '../assets/images/portfolio_business_web_1798317736205.jpg';
import ecommerceImage from '../assets/images/portfolio_ecommerce_1798317736843.jpg';

const InteractiveLaptop3D = lazy(() =>
  import('./InteractiveLaptop3D').then((module) => ({
    default: module.InteractiveLaptop3D,
  }))
);

interface HomeExperienceProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

const PROJECTS = [
  {
    number: '01',
    title: 'Business Website',
    category: 'Website development · Demo concept',
    description:
      'A concept for a modern business website, with clear services and customer-focused calls to action.',
    image: businessWebsiteImage,
    alt: 'Business website demo concept displayed on a laptop',
  },
  {
    number: '02',
    title: 'E-commerce Store',
    category: 'E-commerce · Demo concept',
    description:
      'An online store concept focused on product discovery and a responsive shopping experience.',
    image: ecommerceImage,
    alt: 'E-commerce store demo concept displayed across devices',
  },
];

const SKILLS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Three.js',
  'WebGL',
  'HTML & CSS',
  'Vite',
];

function LaptopStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [loadModel, setLoadModel] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia('(max-width: 760px)').matches
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 760px)');
    const updateViewport = () => setIsMobile(mobileQuery.matches);
    updateViewport();
    mobileQuery.addEventListener('change', updateViewport);
    return () => mobileQuery.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let frame = 0;

    const updateScrollPosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const hero = document.getElementById('home');
        if (!hero) return;
        const heroEnd = hero.offsetTop + hero.offsetHeight;
        const progress = reducedMotion
          ? 0
          : Math.max(
              0,
              Math.min(1, (window.scrollY - heroEnd + window.innerHeight * 0.3) / window.innerHeight)
            );
        stage.style.setProperty('--laptop-shift', `${progress * 24}vw`);
        stage.style.setProperty('--laptop-scale', `${0.8 - progress * 0.08}`);
      });
    };

    updateScrollPosition();
    window.addEventListener('scroll', updateScrollPosition, { passive: true });
    window.addEventListener('resize', updateScrollPosition);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateScrollPosition);
      window.removeEventListener('resize', updateScrollPosition);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isMobile) return;
    if (!('IntersectionObserver' in window)) {
      setLoadModel(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadModel(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <div className="cinematic-stage" ref={stageRef}>
      <div className="cinematic-laptop">
        {loadModel ? (
          <Suspense fallback={<div className="laptop-silhouette" />}>
            <InteractiveLaptop3D />
          </Suspense>
        ) : (
          <div className="laptop-silhouette">
            <div className="laptop-silhouette-screen">
              <span>PG / STUDIO</span>
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="laptop-silhouette-base" />
            {isMobile && (
              <button
                type="button"
                className="cinematic-enable-3d"
                onClick={() => setLoadModel(true)}
                aria-label="Load interactive 3D laptop"
              >
                Explore the 3D laptop
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function HomeExperience({ onOpenInquiry }: HomeExperienceProps) {
  return (
    <div className="cinematic-experience">
      <LaptopStage />
      <div className="cinematic-content">
        <section id="home" className="cinema-hero">
          <div className="cinema-hero-copy">
            <p className="cinema-kicker" data-reveal>
              AI/ML STUDENT <span>·</span> DEVELOPER
            </p>
            <h1 className="cinema-name" data-reveal>
              PRASHANT
              <br />
              <em>GAUTAM</em>
            </h1>
            <p className="cinema-tagline" data-reveal>
              Building ideas through technology.
            </p>
          </div>
          <a className="cinema-scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <span className="cinema-index" aria-hidden="true">
            PORTFOLIO / 2026
          </span>
        </section>

        <section id="about" className="cinema-section cinema-about">
          <div className="cinema-copy" data-reveal>
            <p className="cinema-kicker">01 / A LITTLE ABOUT ME</p>
            <h2>
              Curious by nature.
              <br />
              <em>Building by choice.</em>
            </h2>
            <p className="cinema-body">
              I&apos;m Prashant Gautam, an AI/ML student and developer
              interested in thoughtful digital experiences. I build for the
              web and explore how technology can turn an idea into something
              useful.
            </p>
            <a className="cinema-text-link" href={BRAND_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
              Find me on GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <span className="cinema-side-note">LEARNING / MAKING / REPEATING</span>
        </section>

        <section id="projects" className="cinema-section cinema-projects">
          <div className="cinema-section-heading" data-reveal>
            <p className="cinema-kicker">02 / SELECTED CONCEPTS</p>
            <h2>
              Work in
              <br />
              <em>progress.</em>
            </h2>
            <p className="cinema-body">
              These are demo concepts—not client work—created to explore
              practical, clear digital experiences.
            </p>
          </div>
          <div className="cinema-project-list">
            {PROJECTS.map((project, index) => (
              <article
                className={`cinema-project cinema-project-${index + 1}`}
                data-reveal
                key={project.number}
              >
                <a className="cinema-project-image" href="/projects" aria-label={`View ${project.title} concepts`}>
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="896"
                  />
                </a>
                <div className="cinema-project-meta">
                  <span>{project.number} / {project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
          <a className="cinema-text-link" href="/projects">
            Explore all concepts <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </section>

        <section id="research" className="cinema-section cinema-research">
          <div className="cinema-copy" data-reveal>
            <p className="cinema-kicker">03 / AREAS OF EXPLORATION</p>
            <h2>
              Learning at the
              <br />
              <em>edge of what&apos;s next.</em>
            </h2>
            <p className="cinema-body">
              AI and machine learning are part of what I&apos;m studying.
              I&apos;m interested in the ideas, tools, and experiments that
              connect intelligent systems with useful experiences.
            </p>
            <div className="cinema-research-lines">
              <p><span>01</span> Artificial intelligence &amp; machine learning</p>
              <p><span>02</span> Building and learning through projects</p>
              <p><span>03</span> Interactive interfaces &amp; the web</p>
            </div>
          </div>
          <span className="cinema-side-note">STUDY NOTES / IN PROGRESS</span>
        </section>

        <section id="skills" className="cinema-section cinema-skills">
          <div className="cinema-copy" data-reveal>
            <p className="cinema-kicker">04 / TOOLS I BUILD WITH</p>
            <h2>
              A growing
              <br />
              <em>technical toolkit.</em>
            </h2>
            <p className="cinema-body">
              Technologies used across this portfolio and its interactive
              laptop experience.
            </p>
            <ul className="cinema-skill-list" aria-label="Technologies used">
              {SKILLS.map((skill, index) => (
                <li key={skill}>
                  <span>0{index + 1}</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <span className="cinema-side-note">TOOLS / PRACTICE / PROGRESS</span>
        </section>

        <section id="contact" className="cinema-section cinema-contact">
          <div className="cinema-copy" data-reveal>
            <p className="cinema-kicker">05 / CONTACT</p>
            <h2>
              Have an idea?
              <br />
              <em>Let&apos;s talk.</em>
            </h2>
            <p className="cinema-body">
              Open to conversations, collaborations, and interesting problems.
            </p>
            <a className="cinema-contact-email" href={BRAND_INFO.emailHref}>
              {BRAND_INFO.email} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="cinema-contact-links">
              <a href={BRAND_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={15} aria-hidden="true" /> GitHub
              </a>
              <a href={BRAND_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin size={15} aria-hidden="true" /> LinkedIn
              </a>
              <a href={BRAND_INFO.emailHref}>
                <Mail size={15} aria-hidden="true" /> Email
              </a>
            </div>
            <button
              className="cinema-inquiry-button"
              type="button"
              onClick={() => onOpenInquiry('Portfolio contact')}
            >
              Send a project inquiry <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="cinema-contact-links">
            <a href={BRAND_INFO.phoneHref}>
              <Phone size={15} aria-hidden="true" /> {BRAND_INFO.phoneDisplay}
            </a>
            <a href={BRAND_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
