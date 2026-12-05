import { Link } from "react-router-dom";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Compass,
  Leaf,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import {
  ProjectGrid,
  SectionHeading,
  SiteLayout,
} from "@/components/site/site-shell";
import { projects } from "@/data/site";
import heroImage from "@/assets/scale-hero.png";
import interiorImage from "@/assets/scale-interior.png";
// import plotsImage from "@/assets/scale-plots.jpg";
import commercialImage from "@/assets/scale-commercial.jpg";
import investmentImage from "@/assets/scale-investment.jpg";
import ContactSection from "./contact";
import LocationsSection from "./location";
import PropertyPortfolioSection from "./PropertyPortfolioSection";

const heroSlides = [
  {
    image: heroImage,
    alt: "Karnataka farmland at sunrise",
    caption: "Sunrise over farmland · Doddaballapura",
  },
  {
    image: interiorImage,
    alt: "Premium residential property",
    caption: "Premium living · Bengaluru",
  },
  // {
  //   image: plotsImage,
  //   alt: "Residential plots and landscaped development",
  //   caption: "Residential plots · North Bengaluru",
  // },
  {
    image: commercialImage,
    alt: "Modern commercial development",
    caption: "Commercial assets · Aerospace Park",
  },
  {
    image: investmentImage,
    alt: "Agricultural investment property",
    caption: "Land investment opportunities · Karnataka",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const currentSlide = heroSlides[activeSlide] ?? heroSlides[0]!;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);


  function scrollToProjects() {
    setShowLeadForm(false);

    requestAnimationFrame(() => {
      document.getElementById("projects-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function handleLeadSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    scrollToProjects();
  }

  useEffect(() => {
    if (!showLeadForm) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        scrollToProjects();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [showLeadForm]);

  return (
    <SiteLayout>
      <main id="main-content">
        <section className="home-hero">
          <img
            key={activeSlide}
            className="home-hero-image"
            src={currentSlide.image}
            alt={currentSlide.alt}
            fetchPriority={activeSlide === 0 ? "high" : "auto"}
          />

          <div className="home-hero-overlay" />

          <div className="site-container home-hero-content">
            <div className="hero-copy">
              <span className="eyebrow eyebrow-light">Karnataka Real Estate</span>

              <h2>
                <span>Your Trusted Property</span>
                <span>
                  Partner in <em>Karnataka</em>
                </span>
              </h2>

              <p>Plots · Farm Lands · Commercial · Luxury Homes · Investment Properties</p>

              <div className="hero-actions">
                <Button
                  type="button"
                  variant="secondary"
                  className="hero-primary"
                  onClick={() => setShowLeadForm(true)}
                >
                  Explore Properties <ArrowRight aria-hidden="true" />
                </Button>

                <Button asChild variant="outline" className="hero-secondary">
                  <Link to="/contact">Book Consultation</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="hero-bottomline site-container">
            <span>↓ Scroll</span>

            <span className="hero-slide-caption">{heroSlides?.[activeSlide]?.caption}</span>

            <div className="hero-indicators">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.caption}
                  className={activeSlide === index ? "active" : ""}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-pressed={activeSlide === index}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="intro-section section-pad"
        >
          <div className="site-container intro-grid">
            <ScrollReveal className="intro-copy">
              <span className="eyebrow">A different kind of development partner</span>
              <h2>
                Beyond properties.
                <br />
                <em>We build possibilities.</em>
              </h2>
              <p>
                Scale Asset is built around a simple belief: the best real estate creates value well
                beyond the walls. We bring clear thinking, careful execution, and a lasting
                perspective to every opportunity.
              </p>
              <Button asChild variant="link" className="text-link-button">
                <Link to="/about">
                  Get to know us <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </ScrollReveal>
            <ScrollReveal className="intro-image-wrap">
              <img
                src={interiorImage}
                alt="Quiet, sunlit residence with natural stone, warm timber, and garden views"
                loading="lazy"
              />
              <span className="image-caption">Space for living, made to last</span>
            </ScrollReveal>
          </div>
        </section>

        <section className="stats-section">
          <div className="site-container stats-wrap">
            <div className="stats-heading">
              <span className="eyebrow">The Scale Assets Advantage</span>
              <h2>
                Property opportunities.
                <br />
                <em>Thoughtfully considered.</em>
              </h2>
              <p>
                From residential spaces to commercial assets, discover property opportunities shaped
                around location, purpose, and long-term value.
              </p>
            </div>

            <div className="stats-grid">
              {[
                ["01", "Residential Properties"],
                ["02", "Land & Plots"],
                ["03", "Commercial Assets"],
                ["04", "Investment Properties"],
              ].map(([number, label]) => (
                <div className="stat-item" key={number}>
                  <strong>{number}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Property Portfolio */}
        <PropertyPortfolioSection />

        <section
          id="projects-section"
          className="projects-section section-pad"
        >
          <div className="site-container">
            <div className="section-topline">
              <SectionHeading
                eyebrow="Explore our portfolio"
                title="Discover spaces. Explore possibilities."
                description="From thoughtfully selected residential properties to promising land and commercial opportunities, explore a collection shaped by location, purpose, and potential."
              />
              <Button asChild variant="outline" className="section-cta">
                <Link to="/projects">
                  View all projects <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ProjectGrid slugs={projects.map((project) => project.slug)} />
          </div>
        </section>

        <section className="values-section section-pad">
          <div className="site-container">
            <SectionHeading
              eyebrow="The Scale Asset standard"
              title="Clarity in every detail."
              description="A considered approach from first conversation through long-term stewardship."
            />
            <div className="values-grid">
              {[
                {
                  icon: <ShieldCheck aria-hidden="true" />,
                  title: "Quality-driven execution",
                  text: "A focus on the decisions and details that stand the test of time.",
                },
                {
                  icon: <Compass aria-hidden="true" />,
                  title: "Strategic planning",
                  text: "Clear priorities and a measured path from opportunity to delivery.",
                },
                {
                  icon: <Target aria-hidden="true" />,
                  title: "Transparent communication",
                  text: "Open conversations, considered advice, and dependable follow-through.",
                },
                {
                  icon: <Leaf aria-hidden="true" />,
                  title: "Long-term value",
                  text: "Places and assets conceived with their future in mind.",
                },
                {
                  icon: <Sparkles aria-hidden="true" />,
                  title: "Client-centred thinking",
                  text: "Every project begins with listening to the people it is meant to serve.",
                },
                {
                  icon: <Check aria-hidden="true" />,
                  title: "Professional care",
                  text: "A thoughtful, accountable approach at every stage of the work.",
                },
              ].map((item) => (
                <ScrollReveal className="value-item" key={item.title}>
                  <span className="value-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section section-pad">
          <div className="site-container approach-grid">
            <div className="approach-intro">
              <span className="eyebrow">From vision to place</span>
              <h2>
                A thoughtful process.
                <br />
                <em>A lasting result.</em>
              </h2>
              <p>
                Every project is different. Our approach keeps the purpose clear and the details
                considered.
              </p>
            </div>
            <div className="approach-steps">
              {[
                [
                  "01",
                  "Discover the opportunity",
                  "We understand your goals, evaluate the location, and identify the possibilities that matter.",
                ],
                [
                  "02",
                  "Shape the right strategy",
                  "We bring together thoughtful planning, market understanding, and a clear direction.",
                ],
                [
                  "03",
                  "Create with purpose",
                  "Every decision is guided by quality, attention to detail, and a commitment to lasting value.",
                ],
                [
                  "04",
                  "Build lasting confidence",
                  "From the first conversation to the final handover, we focus on clarity and dependable support.",
                ],
              ].map(([number, title, text]) => (
                <ScrollReveal className="approach-step" key={number}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>


        <section id="locations" className="locations-section section-pad">
          {/* <div className="site-container">
            <div className="locations-heading">
              <span className="eyebrow">Bangalore Market</span>
              <h2>Explore Key <em>Locations</em></h2>
              <p>
                Discover property opportunities across Bangalore's
                most promising locations.
              </p>
            </div>

            <div className="locations-grid">
              {[
                { name: "North Bangalore", areas: "Devanahalli · Yelahanka" },
                { name: "East Bangalore", areas: "Whitefield · Sarjapur Road" },
                { name: "North-West Bangalore", areas: "Yeshwanthpur · Nagasandra" },
                { name: "South Bangalore", areas: "Electronic City · Kanakapura Road" },
              ].map((location) => (
                <article className="location-card" key={location.name}>
                  <h3>{location.name}</h3>
                  <p>{location.areas}</p>
                </article>
              ))}
            </div>
          </div> */}
          <LocationsSection />
        </section>


        <section className="testimonial-section section-pad">
          <div className="site-container testimonial-inner">
            <span className="eyebrow">The Scale Assets philosophy</span>

            <blockquote>
              "The right location creates opportunity. The right decisions create lasting value."
            </blockquote>

            <p>WHERE TIME MEETS LOCATION</p>
          </div>
        </section>
        <ContactSection />
      </main>
      {showLeadForm && (
        <div
          className="lead-modal-overlay"
          onClick={scrollToProjects}
        >
          <div
            className="lead-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lead-modal-close"
              onClick={scrollToProjects}
              aria-label="Close enquiry form"
            >
              <X />
            </button>

            <span className="eyebrow">EXPLORE SCALE ASSET</span>

            <h2 id="lead-modal-title">
              Find a property that <em>fits your vision.</em>
            </h2>

            <p className="lead-modal-description">
              Share a few details and discover property opportunities
              that match your requirements.
            </p>

            <form onSubmit={handleLeadSubmit} className="lead-modal-form">
              <div className="lead-form-field">
                <label htmlFor="lead-name">Full name</label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="lead-form-field">
                <label htmlFor="lead-phone">Phone number</label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  placeholder="+91"
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="lead-form-field">
                <label htmlFor="lead-email">Email address</label>
                <input
                  id="lead-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="lead-form-field">
                <label htmlFor="lead-interest">Property interest</label>
                <select
                  id="lead-interest"
                  name="propertyInterest"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select property type
                  </option>
                  <option>Residential Apartment</option>
                  <option>Residential Sites</option>
                  <option>Villa</option>
                  <option>Villa Sites</option>
                  <option>Commercial Property</option>
                  <option>Commercial Land</option>
                  <option>Farm Land</option>
                  <option>Investment Property</option>
                </select>
              </div>

              <Button type="submit" className="lead-submit-button">
                Explore Properties <ArrowRight aria-hidden="true" />
              </Button>

              <p className="lead-privacy-note">
                Your details will help us understand your property requirements.
              </p>
            </form>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
