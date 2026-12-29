import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const clientProjects = projects.filter((project) => !project.isConcept);

  return [
    { url: SITE.url, priority: 1 },
    ...clientProjects.map((project) => ({ url: `${SITE.url}/work/${project.slug}`, priority: 0.6 })),
  ];
}
