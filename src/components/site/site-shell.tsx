import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import scaleAssetsMark from "@/assets/scale-assets-mark.png";
import {
  emailUrl,
  formattedWhatsAppNumber,
  projectImageAlt,
  projects,
  whatsappUrl,
} from "@/data/site";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/#about" },
  { label: "Property Portfolio", to: "/#property-portfolio" },
  { label: "Projects", to: "/#projects-section" },
  { label: "Locations", to: "/#locations" },
  { label: "Contact", to: "/#contact" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link className="brand-lockup" to="/" aria-label="Scale Assets home">
          <img className="brand-mark" src={scaleAssetsMark} alt="" />
          <span className="brand-copy">
            <span className="brand-name">SCALE ASSET</span>
            <span className="brand-caption">WHERE TIME MEETS LOCATION</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button asChild variant="outline" className="header-cta">
            <Link to="/#contact">
              Let’s discuss your project <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            className="menu-toggle"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <ArrowDownRight aria-hidden="true" />
            </Link>
          ))}
          <Button asChild className="mobile-nav-cta">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Let’s discuss your project
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link
              className="brand-lockup"
              to="/"
              aria-label="Scale Assets home"
            >
              <img className="brand-mark" src={scaleAssetsMark} alt="" />
              <span className="brand-copy">
                <span className="brand-name">SCALE ASSET</span>
                <span className="brand-caption">WHERE TIME MEETS LOCATION</span>
              </span>
            </Link>
            <p>
              Thoughtful development. Lasting value. Places built around
              possibility.
            </p>
          </div>
          <div className="footer-links">
            <span className="eyebrow">Explore</span>
            <Link to="/about">About us</Link>
            <Link to="/projects">Our projects</Link>
            <Link to="/expertise">Our expertise</Link>
          </div>
          <div className="footer-contact">
            <span className="eyebrow">Start a conversation</span>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp · {formattedWhatsAppNumber}
            </a>
            <a className="footer-email-link" href={emailUrl}>
              Email · scaleasset.realtors@gmail.com
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Scale Asset. All rights reserved.
          </span>

          <div className="developer-credit">
            <span>Designed & Developed by</span>

            <a
              href="mailto:umarfarookh.sd@gmail.com?subject=Website%20Development%20Enquiry&body=Hello%20Umar%2C%0A%0AI%20came%20across%20your%20work%20on%20the%20Scale%20Asset%20website%20and%20would%20like%20to%20discuss%20a%20potential%20project.%0A%0ALet's%20connect!"
              aria-label="Email Umar Farookh Syed"
            >
              Umar Farookh Syed
            </a>

            <span className="developer-email">
              <a href="mailto:umarfarookh.sd@gmail.com">
                umarfarookh.sd@gmail.com
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function CallButton() {
  const phoneNumber = formattedWhatsAppNumber.replace(/[^\d+]/g, "");

  return (
    <Button
      asChild
      variant="default"
      className="size-14 min-w-14 shrink-0 rounded-full bg-[#c9a96e] p-0 text-[#0b0d0c] shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#d6ad55] sm:h-14 sm:w-auto sm:px-4"
    >
      <a
        href={`tel:${phoneNumber}`}
        aria-label={`Call Scale Asset at ${formattedWhatsAppNumber}`}
        title="Call Scale Asset"
      >
        <Phone aria-hidden="true" className="size-5" />
        <span className="hidden font-semibold sm:inline">Call</span>
      </a>
    </Button>
  );
}

export function WhatsAppButton() {
  return (
    <Button
      asChild
      variant="default"
      className="size-14 min-w-14 shrink-0 rounded-full bg-whatsapp p-0 text-whatsapp-foreground shadow-[0_10px_30px_-10px_color-mix(in_oklab,var(--whatsapp)_70%,transparent)] transition-all duration-300 hover:-translate-y-1 hover:bg-whatsapp sm:h-14 sm:w-auto sm:px-4"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with Scale Asset on WhatsApp at ${formattedWhatsAppNumber}`}
        title="WhatsApp"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        <span className="hidden font-semibold sm:inline">WhatsApp</span>
      </a>
    </Button>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />

      {/* Floating contact actions */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-4 sm:bottom-6 sm:right-6">
        <CallButton />
        <WhatsAppButton />
      </div>
    </>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function ProjectCard({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return null;

  return (
    <article
      className={`project-card${compact ? " project-card-compact" : ""}`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="project-image-link"
        aria-label={`View ${project.name}`}
      >
        <img src={project.image} alt={projectImageAlt} loading="lazy" />
        <span className="project-open">
          <ArrowRight aria-hidden="true" />
        </span>
      </Link>
      <div className="project-card-info">
        <div>
          <span className="project-kicker">
            {project.category} <span aria-hidden="true">/</span>{" "}
            {project.status}
          </span>
          <h3>
            <Link to={`/projects/${project.slug}`}>{project.name}</Link>
          </h3>
          <p>{project.location}</p>
        </div>
        <Link
          to={`/projects/${project.slug}`}
          className="text-link"
          aria-label={`Explore ${project.name}`}
        >
          Explore <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ProjectGrid({
  slugs,
  compact = false,
}: {
  slugs?: string[];
  compact?: boolean;
}) {
  const selected = slugs
    ? projects.filter((project) => slugs.includes(project.slug))
    : projects;
  return (
    <div className={`project-grid${compact ? " project-grid-compact" : ""}`}>
      {selected.map((project) => (
        <ProjectCard key={project.slug} slug={project.slug} compact={compact} />
      ))}
    </div>
  );
}

export function ContactBanner() {
  return (
    <section id="contact" className="contact-banner">
      <div className="site-container contact-banner-inner">
        <div>
          <span className="eyebrow">A considered next step</span>
          <h2>Let’s build something meaningful together.</h2>
        </div>
        <Button asChild variant="secondary" className="eyebrow">
          <Link to="/contact">
            Get in touch <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
