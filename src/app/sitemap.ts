import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { PAGES, SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const clientProjects = projects.filter((project) => !project.isConcept);

  return [
    ...PAGES.map((page) => ({
      url: `${SITE.url}${page.href === "/" ? "" : page.href}`,
      priority: page.href === "/" ? 1 : 0.8,
    })),
    ...clientProjects.map((project) => ({ url: `${SITE.url}/work/${project.slug}`, priority: 0.6 })),
  ];
}
