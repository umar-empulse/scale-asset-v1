
import {
  ArrowUpRight,
  Sprout,
  House,
  MapPinned,
  Building2,
  Crown,
} from "lucide-react";

import agriculturalLandImage from "@/assets/images/agricultural-land.jpg";
import plotsVillaLayoutImage from "@/assets/images/plots_villa_layout.jpg";
import premiumApartmentImage from "@/assets/images/premium_apartment.jpeg";
import premiumVillaImage from "@/assets/images/Premium_villa.jpg";
import villaPlotsImage from "@/assets/images/villa_plots.jpg";

const propertyCategories = [
  {
    number: "01",
    title: "Apartments",
    description:
      "Explore modern apartment communities suited to different lifestyles and needs.",
    image: premiumApartmentImage,
    icon: Building2,
  },
  {
    number: "02",
    title: "Premium Villa Plots",
    description:
      "Experience exclusive homes with refined architecture and premium living.",
    image: premiumVillaImage,
    icon: Crown,
  },
  {
    number: "03",
    title: "Residential Plots",
    description:
      "Find the right residential plot to build your future in promising locations.",
    image: plotsVillaLayoutImage,
    icon: MapPinned,
  },
  {
    number: "04",
    title: "Villas",
    description:
      "Discover thoughtfully designed villas offering comfort, privacy and a better lifestyle.",
    image: villaPlotsImage,
    icon: House,
  },
  {
    number: "05",
    title: "Agricultural Land",
    description:
      "Explore agricultural land opportunities with potential for long-term growth and investment.",
    image: agriculturalLandImage,
    icon: Sprout,
  },
];

export default function PropertyPortfolioSection() {
  return (
    <section
      id="property-portfolio"
      className="property-portfolio-section section-pad"
    >
      <div className="site-container">
        <div className="portfolio-heading">
          <span className="eyebrow">Explore Our Portfolio</span>

          <h2>
            Discover Properties That
            <em> Match Your Vision</em>
          </h2>

          <p>
            From agricultural investments to premium residences,
            explore property opportunities thoughtfully curated
            for your future.
          </p>
        </div>

        <div className="property-category-grid">
          {propertyCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                className="property-category-card"
                key={category.number}
              >
                <div className="property-category-image">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                  />

                  <div className="property-category-overlay" />

                  <span className="property-category-number">
                    {category.number}
                  </span>

                  <div className="property-category-content">
                    <Icon
                      className="property-category-icon"
                      aria-hidden="true"
                    />

                    <h3>{category.title}</h3>

                    <p>{category.description}</p>

                    <a
                      href="#projects-section"
                      className="property-category-link"
                    >
                      Explore Properties
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
