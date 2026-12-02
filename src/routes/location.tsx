
import { MapPin } from "lucide-react";

import { SiteLayout } from "@/components/site/site-shell";

const locations = [
  {
    name: "North Bangalore",
    areas: "Devanahalli · Yelahanka",
  },
  {
    name: "East Bangalore",
    areas: "Whitefield · Sarjapur Road",
  },
  {
    name: "North-West Bangalore",
    areas: "Yeshwanthpur · Nagasandra",
  },
  {
    name: "South Bangalore",
    areas: "Electronic City · Kanakapura Road",
  },
];

export default function LocationsPage() {
  return (
    <SiteLayout>
      <main id="main-content" className="locations-page">
        <section className="locations-section section-pad">
          <div className="site-container">
            <div className="locations-heading">
              <span className="eyebrow">Bangalore Market</span>

              <h1>
                Discover Bangalore's <em>Key Locations</em>
              </h1>

              <p>
                From emerging growth corridors to established residential
                destinations, explore the locations where we help you
                find the right property opportunities.
              </p>
            </div>

            <div className="locations-grid">
              {locations.map((location, index) => (
                <article
                  className="location-card"
                  key={location.name}
                >
                  <div className="location-card-top">
                    <span className="location-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <MapPin
                      className="location-card-icon"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="location-card-content">
                    <h2>{location.name}</h2>

                    <span className="location-card-divider" />

                    <p>{location.areas}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="locations-footer-note">
              Looking for a property in a specific area?{" "}
              <a href="/contact">Let's discuss your requirements.</a>
            </p>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
