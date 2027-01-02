import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/service-pricing";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  // Project konsep noindex (work/[slug]/page.tsx), jadi tidak dimasukkan ke sitemap.
  const clientProjects = projects.filter((project) => !project.isConcept);

  return [
    { url: SITE.url, priority: 1 },
    ...services.map((service) => ({ url: `${SITE.url}/layanan/${service.slug}`, priority: 0.8 })),
    ...clientProjects.map((project) => ({ url: `${SITE.url}/work/${project.slug}`, priority: 0.6 })),
  ];
}
