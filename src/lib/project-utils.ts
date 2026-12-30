import { ProjectsData } from "@/dev-constants/projects";
import type { Projects } from "@/types";

export function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProjectSlug(project: Pick<Projects, "title"> & { slug?: string }) {
  return project.slug ?? toSlug(project.title);
}

export function getProjectBySlug(slug: string) {
  return ProjectsData.find((project) => getProjectSlug(project) === slug);
}

export function getAllProjectSlugs() {
  return ProjectsData.map((project) => getProjectSlug(project));
}

/**
 * Resolve a slug ignoring case, so any casing variant of a project URL reaches the
 * project's canonical slug via a permanent redirect instead of 404ing. Works in both
 * directions: /projects/dotdays → /projects/DotDays, /projects/SnapToFix → /projects/snap2fix.
 */
export function getCanonicalProjectSlug(slug: string) {
  const match = ProjectsData.find(
    (project) => getProjectSlug(project).toLowerCase() === slug.toLowerCase()
  );
  return match ? getProjectSlug(match) : undefined;
}

/** Tech-stack names that are true programming languages, for schema.org SoftwareSourceCode. */
export const PROJECT_LANGUAGES = new Set([
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  "Go",
  "Rust",
  "JSON",
  "SQL",
  "Dart",
  "Kotlin",
  "C++",
]);

/**
 * Work grouped by how much weight it should carry on the page.
 *
 * Order matters: a reader who only looks at the first group should still come away with an
 * accurate picture, so the platforms come first and the student work last.
 */
export const PROJECT_GROUPS = [
  {
    category: "product" as const,
    label: "Products",
    description: "Multi-tenant platforms I designed, built and run.",
  },
  {
    category: "client" as const,
    label: "Client work",
    description: "Delivered for businesses, from brief to live site.",
  },
  {
    category: "earlier" as const,
    label: "Earlier projects",
    description: "College and learning work, from before the platforms.",
  },
];

export function getProjectsByCategory(category: Projects["category"]) {
  return ProjectsData.filter((project) => project.category === category);
}
