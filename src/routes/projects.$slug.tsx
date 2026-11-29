import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { projects, projectImageAlt } from "@/data/site";
import { ContactBanner, ProjectGrid, SiteLayout } from "@/components/site/site-shell";

export default function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  if (!project) {
    return (
      <SiteLayout>
        <main id="main-content" className="project-missing site-container">
          <span className="eyebrow">Project not found</span>
          <h1>This project isn’t available.</h1>
          <Button asChild>
            <Link to="/projects">
              <ArrowLeft aria-hidden="true" /> Back to projects
            </Link>
          </Button>
        </main>
      </SiteLayout>
    );
  }

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <SiteLayout>
      <main id="main-content">
        <section className="project-detail-hero">
          <img src={project.image} alt={projectImageAlt} fetchPriority="high" />
          <div className="project-detail-overlay" />
          <div className="site-container project-detail-heading">
            <span className="eyebrow eyebrow-light">
              {project.category} · {project.status} · Sample entry
            </span>
            <h1>{project.name}</h1>
            <p>
              <MapPin aria-hidden="true" /> {project.location}
            </p>
          </div>
        </section>
        <section className="project-summary section-pad">
          <div className="site-container project-summary-grid">
            <div>
              <span className="eyebrow">Project overview</span>
              <h2>Designed with a lasting point of view.</h2>
              <p>{project.description}</p>
              <p>
                All project details on this page are sample content; replace them with verified
                project information before publishing.
              </p>
            </div>
            <dl className="project-specifications">
              {project.specifications.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="project-highlights section-pad">
          <div className="site-container highlights-grid">
            <div>
              <span className="eyebrow">Considered details</span>
              <h2>Highlights</h2>
            </div>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <span aria-hidden="true">—</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="gallery-section section-pad">
          <div className="site-container">
            <div className="section-heading">
              <span className="eyebrow">In detail</span>
              <h2>Spaces and perspective.</h2>
              <p>Sample imagery · Replace with project photography</p>
            </div>
            <div className="project-gallery">
              {project.gallery.map((image, index) => (
                <Button
                  asChild
                  variant="ghost"
                  key={`${image}-${index}`}
                  className="gallery-image-action"
                >
                  <button
                    type="button"
                    aria-label={`Open project image ${index + 1}`}
                    onClick={() => setActiveImage(image)}
                  >
                    <img src={image} alt={projectImageAlt} loading="lazy" />
                  </button>
                </Button>
              ))}
            </div>
          </div>
        </section>
        {related.length ? (
          <section className="related-section section-pad">
            <div className="site-container">
              <div className="section-topline">
                <div className="section-heading">
                  <span className="eyebrow">Continue exploring</span>
                  <h2>Related projects</h2>
                </div>
                <Button asChild variant="outline">
                  <Link to="/projects">
                    All projects <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <ProjectGrid slugs={related.map((item) => item.slug)} compact />
            </div>
          </section>
        ) : null}
        <ContactBanner />
      </main>
      {activeImage ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Project image"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveImage(null);
          }}
        >
          <Button
            variant="ghost"
            size="icon"
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close image"
          >
            <X aria-hidden="true" />
          </Button>
          <img src={activeImage} alt={projectImageAlt} />
        </div>
      ) : null}
    </SiteLayout>
  );
}
