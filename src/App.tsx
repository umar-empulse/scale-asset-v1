import { useEffect } from "react";
import { createBrowserRouter, RouterProvider, Outlet, Link, useLocation } from "react-router-dom";

import HomePage from "@/routes/index";
import AboutPage from "@/routes/about";
import LocationsPage from "@/routes/location";
import ProjectsPage from "@/routes/projects";
import ProjectDetailsPage from "@/routes/projects.$slug";
import ContactPage from "@/routes/contact";
import { projects } from "@/data/site";

const pageMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Scale Asset | Thoughtful Real Estate Development",
    description:
      "Scale Asset creates considered real-estate opportunities through thoughtful development, quality execution, and lasting partnerships.",
  },
  "/about": {
    title: "About Scale Asset | Real Estate With Intention",
    description:
      "Meet the principles behind Scale Asset: thoughtful development, clear communication, and a long-term view of real estate.",
  },
  // "/expertise": {
  //   title: "Our Expertise | Scale Asset",
  //   description:
  //     "Explore proposed Scale Asset services in real-estate development, investment, planning, consultation, and asset management.",
  // },
  "/projects": {
    title: "Our Projects | Scale Asset",
    description:
      "Explore the Scale Asset portfolio of residential, development, and investment projects.",
  },
  "/contact": {
    title: "Contact Scale Asset | Start a Conversation",
    description:
      "Contact Scale Asset to discuss a real-estate project, partnership, or property opportunity.",
  },
  "/locations": {
    title: "Key Locations | Scale Asset",
    description:
      "Explore key real estate locations across North, East, South, and North-West Bangalore with Scale Asset.",
  },
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    const projectSlug = pathname.startsWith("/projects/")
      ? pathname.split("/").filter(Boolean).at(-1)
      : undefined;
    const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : undefined;
    const metadata = project
      ? {
          title: `${project.name} | Scale Asset`,
          description: project.description,
        }
      : (pageMetadata[pathname] ?? {
          title: "Page Not Found | Scale Asset",
          description: "The page you are looking for could not be found.",
        });

    document.title = metadata.title;
    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.append(descriptionTag);
    }
    descriptionTag.content = metadata.description;

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <main className="project-missing site-container" id="main-content">
      <span className="eyebrow">404 · Page not found</span>
      <h1>This page isn’t available.</h1>
      <p>The page you’re looking for may have moved or no longer exists.</p>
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

export const appRoutes = [
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/locations", element: <LocationsPage /> },
      { path: "/projects", element: <ProjectsPage /> },
      { path: "/projects/:slug", element: <ProjectDetailsPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

const router = createBrowserRouter(appRoutes);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
