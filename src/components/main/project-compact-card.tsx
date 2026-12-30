import Image from "next/image";
import HomeDetailLink from "@/components/main/home-detail-link";
import { getProjectSlug } from "@/lib/project-utils";
import type { Projects } from "@/types";

/**
 * Quieter card for earlier work: same icon and status language as the full rows, at a
 * smaller size and without the stack. Enough to be recognised and opened, not enough to
 * compete with the production work above it.
 */
const ProjectCompactCard = ({ project }: { project: Projects }) => {
  const isLive = Boolean(project.liveLink);

  return (
    <HomeDetailLink
      href={`/projects/${getProjectSlug(project)}`}
      className="group flex items-center gap-3 rounded-lg border bg-card/30 p-3 transition-colors hover:border-foreground/20 hover:bg-card/60"
    >
      <div className="flex aspect-square h-9 shrink-0 items-center justify-center rounded-md border bg-muted">
        <Image
          src={project.icon}
          alt={`${project.title} project icon`}
          width={28}
          height={28}
          sizes="28px"
          className="h-7 w-7 rounded object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2.5">
          <h3 className="truncate text-sm font-medium text-foreground group-hover:underline">
            {project.title}
          </h3>
          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums text-muted-foreground">
            {isLive && (
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500/90" />
            )}
            {project.date && <span>{new Date(project.date).getFullYear()}</span>}
          </div>
        </div>
        <p className="truncate text-xs leading-relaxed text-muted-foreground">{project.tagline}</p>
      </div>
    </HomeDetailLink>
  );
};

export default ProjectCompactCard;
