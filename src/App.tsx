
import { useEffect } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Link,
  useLocation,
} from "react-router-dom";

import HomePage from "@/routes/index";
import AboutPage from "@/routes/about";
import LocationsPage from "@/routes/location";
import ProjectsPage from "@/routes/projects";
import ProjectDetailsPage from "@/routes/projects.$slug";
import ContactSection from "@/routes/contact";

const pageMetadata: Record<
  string,
  { title: string; description: string }
> = {
  "/": {
    title: "Scale Asset | Your Trusted Real Estate Partner",
    description:
      "Explore residential plots, apartments, villas, agricultural lands and commercial properties with Scale Asset.",
  },
  "/about": {
    title: "About Us | Scale Asset",
    description:
      "Learn about Scale Asset and our approach to property buying, selling, rentals and real estate partnerships.",
  },
  "/projects": {
    title: "Our Projects | Scale Asset",
    description:
      "Explore residential, commercial and investment property opportunities with Scale Asset.",
  },
  "/contact": {
    title: "Contact Us | Scale Asset",
    description:
      "Get in touch with Scale Asset to discuss property opportunities, partnerships and consultations.",
  },
  "/locations": {
    title: "Property Locations | Scale Asset",
    description:
      "Explore key real estate locations across Bengaluru with Scale Asset.",
  },
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Update page metadata.
    const metadata = pageMetadata[pathname] ?? {
      title: pathname.startsWith("/projects/")
        ? "Project Details | Scale Asset"
        : "Page Not Found | Scale Asset",
      description: "Explore property opportunities with Scale Asset.",
    };

    document.title = metadata.title;

    let descriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.content = metadata.description;

    // Handle page scrolling.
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
    <main className="project-missing site-container" id="main-content">
      <span className="eyebrow">404 · Page not found</span>

      <h1>This page isn’t available.</h1>

      <p>
        The page you’re looking for may have moved or no longer exists.
      </p>

      <Link className="text-link" to="/">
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
      { path: "/projects", element: <ProjectsPage /> },
      { path: "/projects/:slug", element: <ProjectDetailsPage /> },
      { path: "/contact", element: <ContactSection /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
