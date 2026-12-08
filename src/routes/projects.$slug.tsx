
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { projects, projectImageAlt } from "@/data/site";
import {
  ContactBanner,
  ProjectGrid,
  SiteLayout,
} from "@/components/site/site-shell";

export default function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);

  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    if (!activeImage) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveImage(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  if (!project) {
    return (
      <SiteLayout>
        <main
          id="main-content"
          className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-24 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a96e]">
            Project not found
          </span>

          <h1 className="mt-5 font-serif text-4xl text-[#f3f0e8] sm:text-5xl">
            This project isn't available.
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-7 text-white/50">
            The project may have been moved or is no longer available.
          </p>

          <Button
            asChild
            className="mt-8 rounded-full bg-[#c9a96e] px-6 text-[#0b0d0c] hover:bg-[#d6b77f]"
          >
            <Link to="/projects">
              <ArrowLeft className="mr-2 size-4" />
              Back to projects
            </Link>
          </Button>
        </main>
      </SiteLayout>
    );
  }

  const related = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <SiteLayout>
      <main id="main-content" className="bg-[#0b0d0c]">

        {/* HERO */}
        <section className="relative isolate flex min-h-[65vh] items-end overflow-hidden sm:min-h-[75vh]">
          <img
            src={project.image}
            alt={projectImageAlt}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />

          <div className="absolute inset-0 bg-linear-to-t from-[#0b0d0c] via-[#0b0d0c]/45 to-black/10" />

          <div className="absolute inset-0 bg-linear-to-r from-[#0b0d0c]/55 to-transparent" />

          <div className="relative mx-auto w-full max-w-screen-2xl px-5 pb-14 pt-40 sm:px-8 sm:pb-20 lg:px-12">
            <Link
              to="/projects"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#c9a96e]"
            >
              <ArrowLeft className="size-4" />
              All projects
            </Link>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#d6b77f]">
                <span className="h-px w-8 bg-[#c9a96e]" />
                {project.category}
                <span className="text-white/35">/</span>
                {project.status}
              </span>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
                {project.name}
              </h1>

              <p className="mt-5 flex items-center gap-2 text-sm text-white/70 sm:text-base">
                <MapPin className="size-4 shrink-0 text-[#c9a96e]" />
                {project.location}
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-[#c9a96e]/60 to-transparent" />
        </section>

        {/* PROJECT OVERVIEW */}
        <section className="border-b border-white/10 bg-[#101411] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-screen-2xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-12">

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">
                Project overview
              </span>

              <h2 className="mt-5 max-w-xl font-serif text-3xl font-medium leading-tight text-[#f3f0e8] sm:text-4xl lg:text-5xl">
                A closer look at what makes this project distinctive.
              </h2>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
                {project.description}
              </p>

              <p className="mt-5 max-w-2xl text-xs leading-7 text-white/35">
                Project information and specifications should be verified
                before making a property decision.
              </p>
            </div>

            <div className="self-center border-y border-white/10">
              {project.specifications.map((item, index) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-6 border-b border-white/10 py-6 last:border-b-0"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-sm text-[#c9a96e]/70">
                      0{index + 1}
                    </span>

                    <dt className="text-sm text-white/55">
                      {item.label}
                    </dt>
                  </div>

                  <dd className="text-right text-sm font-medium text-[#f3f0e8]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="bg-[#0b0d0c] py-20 sm:py-24">
          <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">
                Considered details
              </span>

              <h2 className="mt-5 font-serif text-4xl font-medium text-[#f3f0e8] sm:text-5xl">
                Project highlights
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
                Explore the features and details that define this property.
              </p>
            </div>

            <ul className="divide-y divide-white/10 border-y border-white/10">
              {project.highlights.map((highlight, index) => (
                <li
                  key={highlight}
                  className="flex items-start gap-5 py-6"
                >
                  <span className="mt-1 font-serif text-sm text-[#c9a96e]">
                    0{index + 1}
                  </span>

                  <span className="text-sm leading-7 text-white/75 sm:text-base">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GALLERY */}
        <section className="border-y border-white/10 bg-[#101411] py-20 sm:py-24">
          <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">

            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">
                  In detail
                </span>

                <h2 className="mt-4 font-serif text-3xl font-medium text-[#f3f0e8] sm:text-4xl lg:text-5xl">
                  Spaces and perspective.
                </h2>

                <p className="mt-4 text-sm text-white/45">
                  Explore the project gallery.
                </p>
              </div>

              <span className="text-xs uppercase tracking-[0.15em] text-white/35">
                {project.gallery.length} Images
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  aria-label={`View project image ${index + 1}`}
                  onClick={() => setActiveImage(image)}
                  className={`group relative overflow-hidden rounded-lg border border-white/10 bg-[#141815] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e] ${index === 0
                      ? "sm:col-span-2 sm:row-span-2"
                      : ""
                    }`}
                >
                  <img
                    src={image}
                    alt={projectImageAlt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${index === 0
                        ? "aspect-4/3 h-full sm:aspect-auto"
                        : "aspect-4/3"
                      }`}
                  />

                  <span className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="absolute bottom-4 right-4 flex size-10 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED PROJECTS */}
        {related.length > 0 && (
          <section className="bg-[#0b0d0c] py-20 sm:py-24">
            <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">

              <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">
                    Continue exploring
                  </span>

                  <h2 className="mt-4 font-serif text-3xl font-medium text-[#f3f0e8] sm:text-4xl">
                    Related projects
                  </h2>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="w-fit rounded-full border-white/20 bg-transparent text-[#f3f0e8] hover:border-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0b0d0c]"
                >
                  <Link to="/projects">
                    All projects
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </div>

              <ProjectGrid
                slugs={related.map((item) => item.slug)}
                compact
              />
            </div>
          </section>
        )}

        <ContactBanner />
      </main>

      {/* IMAGE LIGHTBOX */}
      {activeImage && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveImage(null);
            }
          }}
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-5" />
          </button>

          <img
            src={activeImage}
            alt={projectImageAlt}
            className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </SiteLayout>
  );
}
