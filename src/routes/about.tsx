import { Link } from "react-router-dom";
import { ArrowRight, Eye, Handshake, Lightbulb, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { ContactBanner, PageHeading, SiteLayout } from "@/components/site/site-shell";
import interiorImage from "@/assets/scale-interior.png";

export default function AboutPage() {
  return (
    <SiteLayout>
      <main id="main-content">
        <section className="page-intro site-container">
          <PageHeading
            eyebrow="About Scale Asset"
            title="A long view of what real estate can be."
            description="We believe the best places are shaped by clear thinking, considered choices, and a commitment to lasting value."
          />
        </section>
        <section className="about-story section-pad">
          <div className="site-container about-story-grid">
            <ScrollReveal className="about-story-image">
              <img
                src={interiorImage}
                alt="Warm modern residence opening onto a green garden"
                loading="lazy"
              />
              <span className="image-caption">Light, material, and a sense of place</span>
            </ScrollReveal>
            <ScrollReveal className="about-story-copy">
              <span className="eyebrow">Our story · Our philosophy</span>
              <h2>Better places begin with better questions.</h2>
              <p>
                Scale Asset is a real-estate brand focused on bringing thoughtful opportunities to
                life. We start by understanding what matters: the purpose of a project, the
                character of its setting, and the value it should create over time.
              </p>
              <p>
                This profile is a starting point for your real company story. Add your verified
                background, team, and experience when ready.
              </p>
            </ScrollReveal>
          </div>
        </section>
        <section className="principles-section section-pad">
          <div className="site-container">
            <div className="section-heading">
              <span className="eyebrow">What guides us</span>
              <h2>
                Grounded in purpose.
                <br />
                <em>Measured by trust.</em>
              </h2>
            </div>
            <div className="principles-grid">
              {[
                {
                  icon: <Eye aria-hidden="true" />,
                  title: "Our vision",
                  text: "To help shape places that serve people well and hold their value over time.",
                },
                {
                  icon: <Lightbulb aria-hidden="true" />,
                  title: "Our mission",
                  text: "To turn real-estate opportunities into considered outcomes through clear planning and careful delivery.",
                },
                {
                  icon: <Shield aria-hidden="true" />,
                  title: "Our values",
                  text: "Transparency, quality, accountability, and respect for every partnership.",
                },
                {
                  icon: <Handshake aria-hidden="true" />,
                  title: "Our philosophy",
                  text: "Listen closely. Plan carefully. Build for the long term.",
                },
              ].map((item) => (
                <ScrollReveal className="principle-item" key={item.title}>
                  <span className="value-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
        <section className="about-note section-pad">
          <div className="site-container about-note-inner">
            <span className="eyebrow">Why Scale Asset</span>
            <h2>A partner for decisions that matter.</h2>
            <p>
              We bring focus to complexity and care to every relationship—so the next step feels
              clear, considered, and aligned with what matters most.
            </p>
            <Button asChild variant="outline">
              <Link to="/contact">
                Start a conversation <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
        <ContactBanner />
      </main>
    </SiteLayout>
  );
}
