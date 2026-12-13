import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

import {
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
  // { label: "Projects", to: "/#projects-section" },
  { label: "Locations", to: "/#locations" },
  { label: "Contact", to: "/#contact" },
] as const;

const brandName = "SCALE ASSET";
const brandCaption = "WHERE TIME MEETS LOCATION";

function BrandLockup() {
  return (
    <Link
      className="group flex shrink-0 items-center gap-3"
      to="/"
      aria-label="Scale Asset home"
    >
      <img
        className="size-11 object-contain transition-transform duration-500 group-hover:scale-105 sm:size-12"
        src={scaleAssetsMark}
        alt=""
      />

      <span className="flex flex-col">
        <span className="font-serif text-lg font-semibold tracking-[0.15em] text-[#f1f2ef] sm:text-xl">
          {brandName}
        </span>

        <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-[#aeb7b0]">
          {brandCaption}
        </span>
      </span>
    </Link>
  );
}


function HashScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const targetId = decodeURIComponent(hash.slice(1));

    const timeoutId = window.setTimeout(() => {
      const target = document.getElementById(targetId);

      target?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [pathname, hash]);

  return null;
}


export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-transparent px-3 pt-3 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-screen-2xl overflow-visible rounded-2xl border border-white/15 bg-[#202522]/75 shadow-[0_12px_45px_rgba(0,0,0,0.16)] ring-1 ring-white/5 backdrop-blur-2xl">

        {/* HEADER CONTENT */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 lg:py-4">

          <BrandLockup />

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/4 p-1.5 xl:flex"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group relative whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-white/65 transition-all duration-300 hover:bg-white/10 hover:text-white 2xl:px-4"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + MOBILE MENU */}
          <div className="flex shrink-0 items-center gap-3">

            <Link
              to="/#contact"
              className="group hidden items-center gap-3 rounded-full border border-white/70 bg-[#f1f2ef] px-5 py-3 text-[13px] font-semibold text-[#202522] shadow-lg shadow-black/10 transition-all duration-300 hover:border-white hover:bg-white xl:inline-flex"
            >
              Let's Talk

              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-white/30 hover:bg-white/10 xl:hidden"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE GLASS MENU */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-7 xl:hidden"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.2em] text-white/45">
                EXPLORE
              </span>

              <span className="text-xs text-white/30">
                SCALE ASSET
              </span>
            </div>

            <nav
              className="flex flex-col"
              aria-label="Mobile navigation"
            >
              {navigation.map((item, index) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between border-b border-white/10 py-4 text-sm font-medium text-white/75 transition-colors hover:text-white"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-xs tabular-nums text-white/30">
                      0{index + 1}
                    </span>

                    {item.label}
                  </span>

                  <ArrowUpRight className="size-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              ))}
            </nav>

            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex items-center justify-center gap-3 rounded-full bg-[#f1f2ef] px-6 py-4 text-sm font-semibold text-[#202522] transition-colors hover:bg-white"
            >
              Let's discuss your project
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}


export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#171c19] text-[#f1f2ef]">

      {/* SUBTLE BACKGROUND DETAIL */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full border border-white/[0.035]" />
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-white/[0.035]" />

      <div className="relative mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">

        {/* FOOTER MAIN */}
        <div className="grid gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-16 lg:py-20">

          {/* BRAND */}
          <div className="max-w-md">
            <BrandLockup />

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#aeb8b1]">
              Thoughtful property guidance. Lasting value.
              Helping you find the right place for your next chapter.
            </p>

            <Link
              to="/#contact"
              className="group mt-7 inline-flex items-center gap-3 text-sm font-medium text-[#e5e9e5] transition-colors hover:text-white"
            >
              Start a conversation

              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* EXPLORE */}
          <div className="flex flex-col items-start gap-5">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#aeb8b1]">
              EXPLORE
            </span>

            <Link
              className="text-sm text-white/60 transition-colors hover:text-white"
              to="/#about"
            >
              About us
            </Link>

            <Link
              className="text-sm text-white/60 transition-colors hover:text-white"
              to="/#property-portfolio"
            >
              Property Portfolio
            </Link>

            <Link
              className="text-sm text-white/60 transition-colors hover:text-white"
              to="/#projects-section"
            >
              Our Projects
            </Link>

            <Link
              className="text-sm text-white/60 transition-colors hover:text-white"
              to="/#locations"
            >
              Locations
            </Link>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col items-start gap-5">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#aeb8b1]">
              GET IN TOUCH
            </span>

            <a
              className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
              href={`tel:${formattedWhatsAppNumber.replace(/[^\d+]/g, "")}`}
            >
              <Phone className="size-4 text-[#aeb8b1]" />
              {formattedWhatsAppNumber}
            </a>

            <a
              className="group inline-flex items-center gap-3 break-all text-sm text-white/60 transition-colors hover:text-white"
              href={emailUrl}
            >
              <MessageCircle className="size-4 shrink-0 text-[#aeb8b1]" />
              scaleasset.realtors@gmail.com
            </a>

            <a
              className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowUpRight className="size-4 text-[#aeb8b1]" />
              Chat on WhatsApp
            </a>

            <p className="flex items-start gap-3 text-sm leading-6 text-white/50">
              <span className="mt-1">
                <span className="block size-4 text-center text-[#aeb8b1]">
                  ●
                </span>
              </span>
              Bangalore, Karnataka, India
            </p>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">

          <span>
            © {new Date().getFullYear()} Scale Asset. All rights reserved.
          </span>

          <div className="flex flex-col gap-2 md:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <span>Designed & Developed by</span>

              <a
                className="font-medium text-white/75 transition-colors hover:text-white"
                href="mailto:umarfarookh.sd@gmail.com?subject=Website%20Development%20Enquiry&body=Hello%20Umar%2C%0A%0AI%20came%20across%20your%20work%20on%20the%20Scale%20Asset%20website%20and%20would%20like%20to%20discuss%20a%20potential%20project.%0A%0ALet's%20connect!"
                aria-label="Email Umar Farookh Syed"
              >
                Umar Farookh Syed
              </a>
            </div>

            <a
              className="transition-colors hover:text-white"
              href="mailto:umarfarookh.sd@gmail.com"
            >
              umarfarookh.sd@gmail.com
            </a>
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
      className="size-12 min-w-12 shrink-0 rounded-full border border-white/60 bg-[#f1f2ef] p-0 text-[#202522] shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:h-14 sm:w-auto sm:px-4"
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
      className="size-12 min-w-12 shrink-0 rounded-full border border-white/15 bg-[#218b59] p-0 text-white shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#197749] sm:h-14 sm:w-auto sm:px-4"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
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
      <HashScrollHandler />
      <SiteHeader />
      {children}
      <SiteFooter />

      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6 sm:gap-4">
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
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#aeb8b1]">
        <span className="h-px w-7 bg-[#aeb8b1]" />
        {eyebrow}
        <span className="h-px w-7 bg-[#aeb8b1]" />
      </span>

      <h1 className="mt-5 font-serif text-4xl font-medium leading-tight tracking-tight text-[#f1f2ef] sm:text-5xl lg:text-6xl">
        {title}
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
        {description}
      </p>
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
    <div
      className={`max-w-3xl ${align === "center"
        ? "mx-auto text-center"
        : "text-left"
        }`}
    >
      <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#aeb8b1]">
        <span className="h-px w-7 bg-[#aeb8b1]" />
        {eyebrow}
      </span>

      <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-[#f1f2ef] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
          {description}
        </p>
      )}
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
      className={`group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#171c19] transition-all duration-500 hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_20px_45px_rgba(0,0,0,0.22)] ${compact ? "" : ""
        }`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="relative block overflow-hidden"
        aria-label={`View ${project.name}`}
      >
        <img
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${compact ? "aspect-5/3" : "aspect-4/3"
            }`}
          src={project.image}
          alt={projectImageAlt}
          loading="lazy"
        />

        <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/30 bg-[#f1f2ef] text-[#202522] transition-all duration-300 group-hover:rotate-45 group-hover:bg-white">
          <ArrowRight aria-hidden="true" className="size-5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#aeb8b1]">
            {project.category}
            <span className="px-2 text-white/30">/</span>
            {project.status}
          </span>

          <h3 className="mt-3 font-serif text-2xl font-medium text-[#f1f2ef] transition-colors group-hover:text-white">
            <Link to={`/projects/${project.slug}`}>
              {project.name}
            </Link>
          </h3>

          <p className="mt-2 text-sm text-white/50">
            {project.location}
          </p>
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="group/link inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#d4dad5] transition-all hover:gap-3 hover:text-white"
          aria-label={`Explore ${project.name}`}
        >
          Explore

          <ArrowRight
            aria-hidden="true"
            className="size-4"
          />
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
    <div className="grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
      {selected.map((project) => (
        <ProjectCard
          key={project.slug}
          slug={project.slug}
          compact={compact}
        />
      ))}
    </div>
  );
}


export function ContactBanner() {
  return (
    <section
      id="contact"
      className="border-y border-white/10 bg-[#171c19] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">

        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#aeb8b1]">
            <span className="h-px w-7 bg-[#aeb8b1]" />
            A considered next step
          </span>

          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#f1f2ef] sm:text-4xl lg:text-5xl">
            Let's build something meaningful together.
          </h2>
        </div>

        <Button
          asChild
          variant="outline"
          className="group w-fit rounded-full border border-white/30 bg-white/4 px-6 text-[#f1f2ef] transition-all duration-300 hover:border-white hover:bg-[#f1f2ef] hover:text-[#202522]"
        >
          <Link to="/contact">
            Get in touch

            <ArrowRight
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Button>
      </div>
    </section>
  );
}
