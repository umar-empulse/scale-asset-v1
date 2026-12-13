import { useEffect } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Link,
  useLocation,
} from "react-router-dom";

import HomePage from "@/routes/HomePage";
import AboutPage from "@/routes/about";
import LocationsPage from "@/routes/location";
import ProjectDetailsPage from "@/routes/projects.$slug";
import ContactSection from "@/routes/contact";
import { projects } from "@/data/site";
const brandLogo = "/scale-assets-logo.png";
const socialPreviewImage = "/scale-assets-social.png";

type PageMetadata = {
  title: string;
  description: string;
  indexable?: boolean;
};

const pageMetadata: Record<string, PageMetadata> = {
  "/": {
    title: "Scale Asset | Real Estate Channel Partner in Bengaluru",
    description:
      "Explore residential plots, apartments, villas, agricultural land and commercial property opportunities with Scale Asset in Bengaluru, Karnataka.",
  },
  "/about": {
    title: "About Scale Asset | Real Estate Guidance in Bengaluru",
    description:
      "Learn about Scale Asset, a real estate channel partner offering guidance for property buying, selling, rentals and property opportunities in Bengaluru.",
  },
  "/locations": {
    title: "Bengaluru Property Locations | Scale Asset",
    description:
      "Explore property opportunities across North, South, East, West and Central Bengaluru with Scale Asset.",
  },
  "/contact": {
    title: "Contact Scale Asset | Bengaluru Real Estate Enquiries",
    description:
      "Contact Scale Asset in Bengaluru, Karnataka to discuss residential, commercial, plot, villa and land property enquiries.",
  },
};

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function setCanonicalUrl(url: string) {
  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }

  canonical.href = url;
}

function setStructuredData(data: Record<string, unknown> | null) {
  const scriptId = "scale-asset-structured-data";
  let script = document.getElementById(scriptId);

  if (!data) {
    script?.remove();
    return;
  }

  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(data);
}

function getRouteMetadata(pathname: string): PageMetadata | null {
  const exactMatch = pageMetadata[pathname];

  if (exactMatch) return exactMatch;

  if (pathname.startsWith("/projects/")) {
    const pathSegments = pathname.split("/").filter(Boolean);
    const slug = pathSegments[pathSegments.length - 1];
    const project = projects.find((item) => item.slug === slug);

    if (project) {
      return {
        title: `${project.name} | Scale Asset`,
        description: `${project.description} Explore project information for ${project.name} with Scale Asset.`,
        // The current project records are explicitly illustrative sample content.
        // Enable indexing only after the client replaces them with verified details.
        indexable: false,
      };
    }
  }

  return null;
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const metadata = getRouteMetadata(pathname);
    const pageTitle = metadata?.title ?? "Page Not Found | Scale Asset";
    const pageDescription =
      metadata?.description ??
      "The requested page could not be found on the Scale Asset website.";

    const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim();
    const siteOrigin = configuredSiteUrl
      ? new URL(configuredSiteUrl).origin
      : window.location.origin;

    document.title = pageTitle;

    setMetaTag("name", "description", pageDescription);
    setMetaTag(
      "name",
      "robots",
      metadata && metadata.indexable !== false ? "index, follow" : "noindex, nofollow",
    );
    setMetaTag("name", "theme-color", "#0b0d0c");

    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", "Scale Asset");
    setMetaTag("property", "og:title", pageTitle);
    setMetaTag("property", "og:description", pageDescription);
    setMetaTag("property", "og:url", `${siteOrigin}${pathname}`);
    setMetaTag("property", "og:locale", "en_IN");
    setMetaTag(
      "property",
      "og:image",
      new URL(socialPreviewImage, siteOrigin).href,
    );
    setMetaTag("property", "og:image:alt", "Scale Asset real estate opportunities in Bengaluru");

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", pageTitle);
    setMetaTag("name", "twitter:description", pageDescription);
    setMetaTag(
      "name",
      "twitter:image",
      new URL(socialPreviewImage, siteOrigin).href,
    );

    const canonicalUrl = `${siteOrigin}${pathname}`;
    setCanonicalUrl(canonicalUrl);

    if (pathname === "/") {
      const logoUrl = new URL(brandLogo, siteOrigin).href;

      setStructuredData({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${siteOrigin}/#organization`,
            name: "Scale Asset",
            alternateName: "Scale Assets",
            url: `${siteOrigin}/`,
            logo: logoUrl,
            email: "scaleasset.realtors@gmail.com",
            telephone: "+919945957372",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Bengaluru",
              addressRegion: "Karnataka",
              addressCountry: "IN",
            },
          },
          {
            "@type": "WebSite",
            "@id": `${siteOrigin}/#website`,
            name: "Scale Asset",
            alternateName: "Scale Assets",
            url: `${siteOrigin}/`,
            publisher: {
              "@id": `${siteOrigin}/#organization`,
            },
            inLanguage: "en-IN",
          },
        ],
      });
    } else {
      setStructuredData(null);
    }

    // Preserve the existing in-page navigation behaviour.
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    let sectionId: string;

    try {
      sectionId = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-6 py-24 text-center">
      <span className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
        404 · Page not found
      </span>

      <h1 className="font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
        This page isn’t available.
      </h1>

      <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
        The page you’re looking for may have moved or no longer exists.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center border border-primary/40 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        Return to the home page
      </Link>
    </main>
  );
}

function AppLayout() {
  return (
    <>
      <RouteEffects />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/locations", element: <LocationsPage /> },
      { path: "/projects/:slug", element: <ProjectDetailsPage /> },
      { path: "/contact", element: <ContactSection /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
