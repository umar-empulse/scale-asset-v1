import { Link } from "react-router-dom";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Compass,
  Leaf,
  Sparkles,
  Target,
  X,
  Building2,
  Handshake,
  KeyRound,
  Landmark,
  ShieldCheck,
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
                  Channel Partner in <em>INDIA</em>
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
          className="overflow-hidden bg-[#0c0c0b] py-20 sm:py-24 lg:py-32"
        >
          <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-14">

            {/* Introduction */}
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

              <ScrollReveal>
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#d6ad55]">
                  More than a property transaction
                </span>

                <h2 className="mt-6 font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#f5f3ed] sm:text-6xl lg:text-7xl">
                  Real estate.
                  <br />
                  <em className="font-normal text-[#d6ad55]">
                    Made simple.
                  </em>
                </h2>

                <p className="mt-7 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
                  Whether you want to buy, sell or rent a property,
                  Scale Asset is here to help. We support you at
                  every stage, making your property journey easier
                  and more convenient.
                </p>

                <Button
                  asChild
                  variant="link"
                  className="mt-7 h-auto p-0 text-sm font-medium text-[#d6ad55] hover:text-white"
                >
                  <Link to="/contact">
                    Discover how we can help
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </ScrollReveal>

              {/* Banking Partnership */}
              <ScrollReveal className="group relative border border-[#d6ad55]/25 bg-[#151513] p-7 transition-colors duration-500 hover:border-[#d6ad55]/50 sm:p-10 lg:p-12">

                {/* Decorative Corner */}
                <div className="absolute right-0 top-0 h-16 w-16 border-r border-t border-[#d6ad55]/40 transition-all duration-500 group-hover:h-20 group-hover:w-20" />

                <div className="flex h-14 w-14 items-center justify-center border border-[#d6ad55]/35 bg-[#d6ad55]/5 text-[#d6ad55]">
                  <Landmark className="h-7 w-7" />
                </div>

                <span className="mt-8 block text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#d6ad55]">
                  Financial support
                </span>

                <h3 className="mt-4 max-w-md font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
                  Banking Partnerships
                  <br />
                  <em className="font-normal text-[#d6ad55]">
                    Made accessible.
                  </em>
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-8 text-white/65 sm:text-base">
                  We work with banking partners to help our customers
                  explore property loans and financing options. Our
                  team can guide you through the available options
                  based on your property and eligibility.
                </p>

                <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-6">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#d6ad55]" />

                  <p className="text-xs leading-7 text-white/50 sm:text-sm">
                    Financing options are subject to bank approval
                    and applicable eligibility criteria.
                  </p>
                </div>

              </ScrollReveal>
            </div>

            {/* Payment Information */}
            <div className="mt-16 border-y border-white/10 py-6 sm:mt-20 sm:py-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">

                <p className="max-w-4xl text-sm leading-7 text-white/50">
                  <span className="font-semibold text-white/80">
                    Additional payment information:
                  </span>{" "}
                  Some selected projects may offer a{" "}
                  <span className="font-semibold tracking-wide text-[#d6ad55]">
                    20:80
                  </span>{" "}
                  payment option, with 20% at booking and the remaining
                  80% at handover. Terms and eligibility vary by project.
                </p>

                <span className="shrink-0 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#d6ad55]/80">
                  Selected projects only
                </span>

              </div>
            </div>

            {/* Services */}
            <div className="mt-20 sm:mt-24">

              <ScrollReveal className="mb-12 max-w-3xl sm:mb-14">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#d6ad55]">
                  Our services
                </span>

                <h2 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#f5f3ed] sm:text-5xl lg:text-6xl">
                  Every property journey.
                  <br />
                  <em className="font-normal text-[#d6ad55]">
                    One trusted partner.
                  </em>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-white/55 sm:text-base">
                  From your first property search to selling or renting
                  your property, we help you find the right way forward.
                </p>
              </ScrollReveal>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                {/* Buy and Sell */}
                <ScrollReveal className="group flex min-h-80 flex-col border border-white/10 bg-white/[0.025] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#d6ad55]/50 hover:bg-white/[0.045] sm:p-9">

                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#d6ad55]/80">
                    Transactions
                  </span>

                  <div className="mb-8 mt-7 flex h-12 w-12 items-center justify-center border border-[#d6ad55]/30 text-[#d6ad55] transition-colors duration-300 group-hover:bg-[#d6ad55] group-hover:text-[#0c0c0b]">
                    <Building2 className="h-5 w-5" />
                  </div>

                  <h3 className="font-serif text-2xl text-white sm:text-3xl">
                    Buy & Sell
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-white/60">
                    Looking for a property or planning to sell one?
                    We help you find suitable opportunities and connect
                    with potential buyers.
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#d6ad55]">
                      Buying & resale assistance
                    </span>
                  </div>

                </ScrollReveal>

                {/* Rental Assistance */}
                <ScrollReveal className="group flex min-h-80 flex-col border border-white/10 bg-white/[0.025] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#d6ad55]/50 hover:bg-white/[0.045] sm:p-9">

                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#d6ad55]/80">
                    Rental services
                  </span>

                  <div className="mb-8 mt-7 flex h-12 w-12 items-center justify-center border border-[#d6ad55]/30 text-[#d6ad55] transition-colors duration-300 group-hover:bg-[#d6ad55] group-hover:text-[#0c0c0b]">
                    <KeyRound className="h-5 w-5" />
                  </div>

                  <h3 className="font-serif text-2xl text-white sm:text-3xl">
                    Rent & Earn
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-white/60">
                    Not interested in selling your property? We help
                    property owners explore rental opportunities and
                    connect with potential tenants.
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#d6ad55]">
                      Rental assistance
                    </span>
                  </div>

                </ScrollReveal>

                {/* End-to-End Support */}
                <ScrollReveal className="group flex min-h-80 flex-col border border-white/10 bg-white/[0.025] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#d6ad55]/50 hover:bg-white/[0.045] sm:p-9 md:col-span-2 xl:col-span-1">

                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#d6ad55]/80">
                    Partnership
                  </span>

                  <div className="mb-8 mt-7 flex h-12 w-12 items-center justify-center border border-[#d6ad55]/30 text-[#d6ad55] transition-colors duration-300 group-hover:bg-[#d6ad55] group-hover:text-[#0c0c0b]">
                    <Handshake className="h-5 w-5" />
                  </div>

                  <h3 className="font-serif text-2xl text-white sm:text-3xl">
                    End-to-End Support
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-white/60">
                    We support you through property selection,
                    financing assistance, buying, selling and
                    rental services.
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#d6ad55]">
                      Your property partner
                    </span>
                  </div>

                </ScrollReveal>

              </div>
            </div>

            {/* Property Categories */}
            <div className="mt-20 border-t border-white/10 pt-9 sm:mt-28 sm:pt-11">

              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#d6ad55]">
                Property categories
              </span>

              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 sm:gap-x-12">

                {[
                  "Apartments",
                  "Residential Plots",
                  "Villas",
                  "Commercial Properties",
                  "Agricultural Lands",
                ].map((category) => (
                  <span
                    key={category}
                    className="font-serif text-lg text-white/65 transition-colors duration-300 hover:text-[#d6ad55] sm:text-xl"
                  >
                    {category}
                  </span>
                ))}

              </div>
            </div>

          </div>
        </section>



        {/* Property Portfolio */}
        <PropertyPortfolioSection />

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

        <LocationsSection />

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
