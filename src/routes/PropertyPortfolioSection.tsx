
import { ArrowUpRight } from "lucide-react";

import agriculturalLandImage from "@/assets/images/agricultural-land.jpg";
import plotsVillaLayoutImage from "@/assets/images/plots_villa_layout.jpg";
import premiumApartmentImage from "@/assets/images/premium_apartment.jpeg";
import premiumVillaImage from "@/assets/images/Premium_villa.jpg";
import villaPlotsImage from "@/assets/images/villa_plots.jpg";

const propertyCategories = [
  {
    title: "Apartments",
    description:
      "Explore apartments in locations that suit your lifestyle and budget.",
    image: premiumApartmentImage,
  },
  {
    title: "Premium Villa Plots",
    description:
      "Find premium plots designed for building your dream villa.",
    image: premiumVillaImage,
  },
  {
    title: "Residential Plots",
    description:
      "Choose a plot and build a home that is truly yours.",
    image: plotsVillaLayoutImage,
  },
  {
    title: "Villas",
    description:
      "Explore beautiful villas designed for comfortable living.",
    image: villaPlotsImage,
  },
  {
    title: "Agricultural Land",
    description:
      "Discover agricultural land for farming and long-term investment.",
    image: agriculturalLandImage,
  },
];

export default function PropertyPortfolioSection() {
  return (
    <section
      id="property-portfolio"
      className="overflow-hidden bg-[#11110f] py-12 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-14">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#d6ad55] sm:text-xs">
            Explore Our Portfolio
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#f5f3ed] sm:text-5xl lg:text-6xl">
            Find a Property That
            <br className="hidden sm:block" />
            <em className="text-[#d6ad55]">
              Feels Right for You.
            </em>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
            Looking for a home, a plot or land for investment?
            Explore our range of properties and find an option
            that matches your needs.
          </p>

          <div className="mx-auto mt-8 h-px w-16 bg-[#d6ad55]/60" />
        </div>

        {/* Property Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-7">

          {propertyCategories.map((category, index) => (
            <article
              key={category.title}
              className={`group relative isolate min-h-[30rem] overflow-hidden bg-[#191916] sm:min-h-[32rem] ${index >= 3 ? "lg:col-span-3" : "lg:col-span-2"
                }`}
            >
              {/* Property Image */}
              <img
                src={category.image}
                alt={category.title}
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full scale-[0.96] object-fill transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/65 to-black/10 transition-all duration-500 group-hover:from-black/95 group-hover:via-black/60" />

              {/* Additional bottom readability layer */}
              <div className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-black/55 via-black/20 to-transparent" />

              {/* Card Content */}
              <div className="flex min-h-[30rem] flex-col justify-end p-7 sm:min-h-[32rem] sm:p-9 lg:p-10">

                <span className="mb-4 block h-px w-12 bg-[#d6ad55] transition-all duration-500 group-hover:w-20" />

                <h3 className="max-w-xl font-serif text-2xl font-medium uppercase leading-tight tracking-wide text-white drop-shadow-md sm:text-3xl lg:text-4xl">
                  {category.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/90 drop-shadow-md sm:text-base sm:leading-8">
                  {category.description}
                </p>

                {/* Explore Link */}
                <a
                  href="#projects-section"
                  className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#d6ad55]/60 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e5c47e] transition-all duration-300 hover:gap-5 hover:border-[#d6ad55] hover:text-white"
                >
                  Explore Properties
                  <ArrowUpRight className="h-4 w-4" />
                </a>

              </div>
            </article>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs leading-6 text-white/50">
            Find the right space for your next chapter.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#d6ad55] transition-colors hover:text-white"
          >
            Need help choosing?
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
