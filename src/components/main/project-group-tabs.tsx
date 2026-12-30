"use client";

import { useId, useState } from "react";
import ProjectCompactCard from "@/components/main/project-compact-card";
import ProjectRow from "@/components/main/project-row";
import type { ProjectCategory, Projects } from "@/types";

interface ProjectGroup {
  category: ProjectCategory;
  label: string;
  description: string;
  projects: Array<Projects>;
}

/**
 * Tabs over the work, defaulting to the platforms.
 *
 * Every group stays mounted and inactive panels are hidden rather than unmounted, so the
 * full list is in the HTML for crawlers and in-page find, and switching tabs costs nothing.
 */
const ProjectGroupTabs = ({ groups }: { groups: Array<ProjectGroup> }) => {
  const [active, setActive] = useState<ProjectCategory>(groups[0]?.category ?? "product");
  const baseId = useId();

  return (
    <div>
      <div role="tablist" aria-label="Filter work by type" className="mb-5 flex flex-wrap gap-1.5">
        {groups.map((group) => {
          const isActive = group.category === active;
          return (
            <button
              key={group.category}
              type="button"
              role="tab"
              id={`${baseId}-tab-${group.category}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${group.category}`}
              onClick={() => setActive(group.category)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                isActive
                  ? "border-foreground/25 bg-foreground text-background"
                  : "border-border bg-transparent text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              }`}
            >
              {group.label}
              <span className={isActive ? "text-background/60" : "text-muted-foreground/70"}>
                {group.projects.length}
              </span>
            </button>
          );
        })}
      </div>

      {groups.map((group) => {
        const isActive = group.category === active;
        return (
          <div
            key={group.category}
            role="tabpanel"
            id={`${baseId}-panel-${group.category}`}
            aria-labelledby={`${baseId}-tab-${group.category}`}
            hidden={!isActive}
          >
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              {group.description}
            </p>

            {group.category === "earlier" ? (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {group.projects.map((project) => (
                  <ProjectCompactCard key={project.title} project={project} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col">
                {group.projects.map((project) => (
                  <ProjectRow key={project.title} project={project} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProjectGroupTabs;
