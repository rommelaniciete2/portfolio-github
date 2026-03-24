import type { CollectionEntry } from "astro:content";

type ProjectEntry = CollectionEntry<"projects">;

export function sortProjects(projects: ProjectEntry[]): ProjectEntry[] {
  return [...projects].sort((left, right) => {
    if (left.data.featured !== right.data.featured) {
      return Number(right.data.featured) - Number(left.data.featured);
    }

    return right.data.period.localeCompare(left.data.period);
  });
}

export function getFeaturedProjects(
  projects: ProjectEntry[],
  count = 2
): ProjectEntry[] {
  return sortProjects(projects)
    .filter((project) => project.data.featured)
    .slice(0, count);
}
