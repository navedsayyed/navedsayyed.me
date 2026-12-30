import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import HomeDetailLink from "@/components/main/home-detail-link";
import { getProjectSlug } from "@/lib/project-utils";
import type { Projects } from "@/types";

/**
 * Full-weight row: icon, stack and a live marker. Used for the platforms and client work,
 * where the detail is the point. Earlier projects deliberately get a plainer treatment —
 * showing everything at this size flattens six years of progression into one undifferentiated
 * list, and the student work ends up competing with the production work.
 */
const ProjectRow = ({ project }: { project: Projects }) => {
  const isLive = Boolean(project.liveLink);

  return (
    <HomeDetailLink
      href={`/projects/${getProjectSlug(project)}`}
      className="group flex items-start justify-between gap-4 border-t py-5 transition-colors first:border-t-0 first:pt-0 hover:bg-muted/30"
    >
      {/* flex-1 is load-bearing: without it this box shrink-to-fits its widest line
          (the tagline), so the year right-aligns to a different edge on every row. */}
      <div className="flex min-w-0 flex-1 gap-3.5">
        <div className="mt-0.5 flex aspect-square h-11 shrink-0 items-center justify-center rounded-lg border bg-muted">
          <Image
            src={project.icon}
            alt={`${project.title} project icon`}
            width={36}
            height={36}
            sizes="36px"
            className="h-9 w-9 rounded object-cover"
            title={project.title}
          />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="text-[15px] font-medium text-foreground group-hover:underline">
              {project.title}
            </h3>
            {/* Status and year share one right-aligned group. As a pill beside the title the
                status was the loudest thing in the row and left every title on a ragged
                baseline, since only some projects carry one. */}
            <div className="flex shrink-0 items-center gap-2.5 font-mono text-xs tabular-nums text-muted-foreground">
              {isLive && (
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500/90" />
                  Live
                </span>
              )}
              {project.date && <span>{new Date(project.date).getFullYear()}</span>}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech.name}
                className="rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
    </HomeDetailLink>
  );
};

export default ProjectRow;
