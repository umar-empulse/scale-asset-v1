import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { projects, type ProjectStatus } from "@/data/site";
import { PageHeading, ProjectCard, SiteLayout } from "@/components/site/site-shell";

type ProjectFilter = ProjectStatus | "All";

export default function ProjectsPage() {
  const [status, setStatus] = useState<ProjectFilter>("All");
  const [search, setSearch] = useState("");

  // Generate filter options from the available project data.
  const filters = useMemo<ProjectFilter[]>(
    () => ["All", ...new Set(projects.map((project) => project.status))],
    [],
  );

  // Filter projects by status and search phrase.
  const visibleProjects = useMemo(() => {
    const phrase = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesStatus = status === "All" || project.status === status;

      const searchableText =
        `${project.name} ${project.location} ${project.category}`.toLowerCase();

      const matchesSearch = !phrase || searchableText.includes(phrase);

      return matchesStatus && matchesSearch;
    });
  }, [search, status]);

  return (
    <SiteLayout>
      <main id="main-content">
        <section className="page-intro site-container">
          <PageHeading
            eyebrow="Our projects · Property portfolio"
            title="A portfolio shaped by possibility."
            description="Discover our portfolio of thoughtfully selected properties, from residential developments to commercial and investment opportunities."
          />
        </section>

        <section className="portfolio-section section-pad">
          <div className="site-container">
            <div className="portfolio-tools">
              <div className="filter-row" role="group" aria-label="Filter projects by status">
                {filters.map((filter) => (
                  <Button
                    key={filter}
                    variant={status === filter ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatus(filter)}
                    aria-pressed={status === filter}
                  >
                    {filter}
                  </Button>
                ))}
              </div>

              <label className="project-search">
                <Search aria-hidden="true" />
                <span className="sr-only">Search projects</span>

                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name or location"
                />
              </label>
            </div>

            <p className="portfolio-count" aria-live="polite">
              {visibleProjects.length} {" "}
              {visibleProjects.length === 1 ? "project" : "projects"}
            </p>

            {visibleProjects.length > 0 ? (
              <div className="project-grid portfolio-grid">
                {visibleProjects.map((project) => (
                  <ProjectCard key={project.slug} slug={project.slug} />
                ))}
              </div>
            ) : (
              <p className="empty-state">
                No projects match your search. Try a different name or location.
              </p>
            )}
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
