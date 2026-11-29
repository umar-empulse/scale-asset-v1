import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
// import { ScrollReveal } from "@/components/site/scroll-reveal";
// import { ContactBanner, PageHeading, SiteLayout } from "@/components/site/site-shell";
import { services } from "@/data/site";
import { ContactBanner, PageHeading, SiteLayout } from "@/components/site/site-shell";
import { ScrollReveal } from "@/components/site/scroll-reveal";

export default function ExpertisePage() {
  return (
    <SiteLayout>
      <main id="main-content">
        <section className="page-intro site-container">
          <PageHeading
            eyebrow="Our expertise · Proposed services"
            title="Perspective from first idea to lasting value."
            description="These proposed service areas can be edited to reflect the capabilities Scale Asset offers today."
          />
        </section>
        <section className="services-section section-pad">
          <div className="site-container service-list">
            {services.map((service) => (
              <ScrollReveal className="service-row" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <span className="service-arrow">
                  <ArrowRight aria-hidden="true" />
                </span>
              </ScrollReveal>
            ))}
          </div>
        </section>
        <section className="expertise-note section-pad">
          <div className="site-container expertise-note-inner">
            <span className="eyebrow">One conversation at a time</span>
            <h2>Let’s find the right way forward.</h2>
            <p>
              Tell us what you are considering, and we can explore whether our approach is the right
              fit.
            </p>
            <Button asChild variant="outline">
              <Link to="/contact">
                Discuss an opportunity <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
        <ContactBanner />
      </main>
    </SiteLayout>
  );
}
