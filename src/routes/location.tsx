
import { MapPin, ArrowUpRight } from "lucide-react";

const locations = [
  {
    name: "North Bengaluru",
    areas: "Devanahalli · Yelahanka · Hebbal",
  },
  {
    name: "North-East Bengaluru",
    areas: "Thanisandra · Hennur · Kalyan Nagar",
  },
  {
    name: "East Bengaluru",
    areas: "Whitefield · KR Puram · Hoodi",
  },
  {
    name: "South-East Bengaluru",
    areas: "Sarjapur Road · Bellandur · Electronic City",
  },
  {
    name: "South Bengaluru",
    areas: "JP Nagar · Bannerghatta Road · Kanakapura Road",
  },
  {
    name: "South-West Bengaluru",
    areas: "Uttarahalli · RR Nagar · Kengeri",
  },
  {
    name: "West Bengaluru",
    areas: "Rajajinagar · Vijayanagar · Nagarbhavi",
  },
  {
    name: "North-West Bengaluru",
    areas: "Yeshwanthpur · Peenya · Nagasandra",
  },
  {
    name: "Central Bengaluru",
    areas: "MG Road · Vasanth Nagar · Shivajinagar",
  },
];

// src / App.tsx
// src / main.tsx
// src / routes / HomePage.tsx
// src / components / site / site - shell.tsx
// vite.config.ts
// package.json
// index.html

export default function LocationsSection() {
  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="bg-[#0b0d0c] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14 lg:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a96e]">
            Areas We Cover
          </span>

          <h2
            id="locations-heading"
            className="mt-4 font-serif text-3xl leading-tight text-[#f3f0e8] sm:text-4xl lg:text-5xl"
          >
            Explore Properties Across{" "}
            <span className="text-[#c9a96e]">Bengaluru</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#a7a99f] sm:text-base">
            Explore residential, commercial and land opportunities
            across Bengaluru's key neighbourhoods and growing areas.
          </p>
        </div>

        {/* Location cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {locations.map((location) => (
            <article
              key={location.name}
              className="group flex min-h-44 flex-col justify-between border border-white/10 bg-[#141815] px-5 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a96e]/50 hover:bg-[#191e1a] sm:min-h-48 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#a7a99f]">
                  Bengaluru
                </span>

                <MapPin
                  aria-hidden="true"
                  className="size-5 text-[#c9a96e] transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <div className="mt-8">
                <h3 className="font-serif text-xl text-[#f3f0e8] sm:text-2xl">
                  {location.name}
                </h3>

                <div className="my-4 h-px w-10 bg-[#c9a96e]/60 transition-all duration-300 group-hover:w-16" />

                <p className="text-sm leading-6 text-[#a7a99f]">
                  {location.areas}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:mt-12 sm:flex-row">
          <p className="text-sm text-[#a7a99f]">
            Looking for a property in another area?
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#c9a96e] transition-colors hover:text-[#e0c28b]"
          >
            Talk to our team
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}