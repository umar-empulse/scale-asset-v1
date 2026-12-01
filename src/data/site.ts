import heroImage from "@/assets/scale-hero.png";
import interiorImage from "@/assets/scale-interior.png";
import residencesImage from "@/assets/scale-residences.png";

export type ProjectStatus = "Completed" | "Ongoing" | "Upcoming";

export type Project = {
  slug: string;
  name: string;
  location: string;
  category: string;
  status: ProjectStatus;
  description: string;
  image: string;
  gallery: string[];
  highlights: string[];
  specifications: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "residence-no-01",
    name: "Residence No. 01",
    location: "Location to be confirmed",
    category: "Residential",
    status: "Ongoing",
    description:
      "A sample residential development shaped around light, lasting materials, and a considered connection to its setting.",
    image: residencesImage,
    gallery: [residencesImage, interiorImage, heroImage],
    highlights: [
      "Thoughtful site planning",
      "Natural materials",
      "Landscaped shared spaces",
    ],
    specifications: [
      { label: "Project type", value: "Residential" },
      { label: "Status", value: "Ongoing — sample data" },
      { label: "Location", value: "To be confirmed" },
    ],
  },
  {
    slug: "courtyard-house",
    name: "Courtyard House",
    location: "Location to be confirmed",
    category: "Private residence",
    status: "Completed",
    description:
      "An illustrative private residence with quiet interiors, generous daylight, and a garden-led plan.",
    image: interiorImage,
    gallery: [interiorImage, heroImage, residencesImage],
    highlights: [
      "Daylight-led interiors",
      "Indoor-outdoor living",
      "Warm, durable finishes",
    ],
    specifications: [
      { label: "Project type", value: "Private residence" },
      { label: "Status", value: "Completed — sample data" },
      { label: "Location", value: "To be confirmed" },
    ],
  },
  {
    slug: "horizon-residences",
    name: "Horizon Residences",
    location: "Location to be confirmed",
    category: "Residential",
    status: "Upcoming",
    description:
      "A proposed collection of contemporary homes, presented here as editable sample portfolio content.",
    image: heroImage,
    gallery: [heroImage, residencesImage, interiorImage],
    highlights: [
      "Calm architectural language",
      "Landscape integration",
      "Flexible living spaces",
    ],
    specifications: [
      { label: "Project type", value: "Residential" },
      { label: "Status", value: "Upcoming — sample data" },
      { label: "Location", value: "To be confirmed" },
    ],
  },
];

export const projectImageAlt =
  "Contemporary architecture with natural stone and landscaped grounds";

export const services = [
  {
    number: "01",
    title: "Real Estate Development",
    text: "From early vision through delivery, shaping places with a long view of quality and value.",
  },
  {
    number: "02",
    title: "Property Investment",
    text: "Thoughtful evaluation of opportunities, with a focus on enduring fundamentals.",
  },
  {
    number: "03",
    title: "Project Planning",
    text: "Clear priorities, considered decisions, and a coordinated path from idea to execution.",
  },
  {
    number: "04",
    title: "Property Consultation",
    text: "Practical guidance to help clients make informed real-estate decisions.",
  },
  {
    number: "05",
    title: "Asset Management",
    text: "Careful stewardship designed to support performance and long-term usefulness.",
  },
];

export const whatsappUrl =
  "https://wa.me/919945957372?text=Hello%20Scale%20Assets%2C%20I%27d%20like%20to%20discuss%20a%20project.";

export const formattedWhatsAppNumber = "+91 99459 57372";


export const emailUrl =
  `mailto:scaleasset.realtors@gmail.com?subject=${encodeURIComponent(
    "Project Enquiry - Scale Asset"
  )}&body=${encodeURIComponent(
    "Hello Scale Asset Team,\n\nI would like to discuss a real estate project with you.\n\nProject Type:\nLocation:\nMessage:\n\nLooking forward to hearing from you.\n\nThank you."
  )}`;
