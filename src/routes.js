import {
  getServicePath,
  serviceSections,
  servicesBySection,
} from "./data/services.js";

const brand = "Superguard Pest Control UK";

const coreRoutes = [
  {
    path: "/",
    title: `Pest Control London | ${brand}`,
    description:
      "Superguard Pest Control UK provides pest control for homes and businesses across London. Call 07448 701144 to discuss your pest problem.",
  },
  {
    path: "/about-us/",
    title: `About Us | ${brand}`,
    description:
      "Learn about Superguard Pest Control UK and our pest control services for homes and businesses across London.",
  },
  {
    path: "/services/",
    title: `Pest Control Services in London | ${brand}`,
    description:
      "Explore pest control services across London for rats, mice, bed bugs, cockroaches, wasp nests, bird proofing and more.",
  },
  {
    path: "/contact-us/",
    title: `Contact Us | ${brand}`,
    description:
      "Need pest control in London? Call Superguard Pest Control UK on 07448 701144 or send an enquiry online.",
  },


{
  path: "/portfolio/",
  title: "Pest Control Portfolio London | Superguard Pest Control UK",
  description:
    "Explore examples of residential inspections, commercial pest management and bird proofing for London properties.",
},



];

const serviceHubRoutes = [
  {
    path: serviceSections.residential.path,
    title: `Residential Pest Control London | ${brand}`,
    description:
      "Explore pest control for London homes and flats, including mice, rats, bed bugs, cockroaches, ants, textile pests, wasp nests and bird proofing.",
  },
  {
    path: serviceSections.commercial.path,
    title: `Commercial Pest Control London | ${brand}`,
    description:
      "Find commercial pest control for London offices, restaurants, hotels, warehouses, shops and managed properties. Enquire about inspections or ongoing support.",
  },
];

const serviceDetailRoutes = Object.entries(servicesBySection).flatMap(
  ([section, services]) =>
    services.map((service) => ({
      path: getServicePath(section, service.slug),
      title: `${service.name} in London | ${brand}`,
      description: service.summary,
    })),
);

export const publicRoutes = [
  ...coreRoutes,
  ...serviceHubRoutes,
  ...serviceDetailRoutes,
];

export function getPageMetadata(pathname) {
  const path = pathname.replace(/\/+$/, "") + "/";
  return publicRoutes.find((route) => route.path === path);
}