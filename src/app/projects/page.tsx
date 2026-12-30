import type { Metadata } from "next";
import PageShellWrapper from "@/components/layouts/page-shell";
import ShellWrapper from "@/components/layouts/shell-wrapper";
import ProjectCompactCard from "@/components/main/project-compact-card";
import ProjectRow from "@/components/main/project-row";
import { DeveloperDetails } from "@/dev-constants/details";
import { ProjectsData } from "@/dev-constants/projects";
import { getProjectSlug, getProjectsByCategory, PROJECT_GROUPS } from "@/lib/project-utils";

const siteUrl = DeveloperDetails.portfolio.replace(/\/$/, "");

const description = `Full-stack and mobile projects built by ${DeveloperDetails.name} — complaint management systems, music streaming apps, AI-powered platforms and more, using React, Next.js, React Native, TypeScript and Supabase.`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  keywords: [
    "Naved A. Sayyed projects",
    "React Native projects",
    "Next.js projects",
    "Full Stack Developer portfolio",
    "React developer projects India",
    ...ProjectsData.map((project) => project.title),
  ],
  openGraph: {
    title: `Projects | ${DeveloperDetails.name}`,
    description,
    url: `${siteUrl}/projects`,
    siteName: DeveloperDetails.name,
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `Projects by ${DeveloperDetails.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${DeveloperDetails.name}`,
    description,
    images: [`${siteUrl}/og-image.png`],
  },
  alternates: { canonical: `${siteUrl}/projects` },
};

const ProjectsPage = () => {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects` },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Projects | ${DeveloperDetails.name}`,
    description,
    url: `${siteUrl}/projects`,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: DeveloperDetails.name,
      url: siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: ProjectsData.length,
      itemListElement: ProjectsData.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        description: project.tagline,
        item: `${siteUrl}/projects/${getProjectSlug(project)}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <PageShellWrapper bare contentClassName="flex flex-col">
        <ShellWrapper wide>
          <header className="space-y-2 px-2 pt-12 pb-8">
            <h1 className="text-3xl font-medium tracking-tight text-foreground">Projects</h1>
            <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          </header>
        </ShellWrapper>

        <ShellWrapper wide>
          <div className="flex flex-col gap-10 px-2 pb-16">
            {PROJECT_GROUPS.map((group) => {
              const projects = getProjectsByCategory(group.category);
              if (projects.length === 0) return null;

              return (
                <section key={group.category} aria-labelledby={`projects-${group.category}`}>
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h2
                      id={`projects-${group.category}`}
                      className="font-mono text-xs uppercase tracking-[0.14em] text-foreground"
                    >
                      {group.label}
                    </h2>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {projects.length}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>

                  {group.category === "earlier" ? (
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {projects.map((project) => (
                        <ProjectCompactCard key={project.title} project={project} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      {projects.map((project) => (
                        <ProjectRow key={project.title} project={project} />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </ShellWrapper>
      </PageShellWrapper>
    </>
  );
};

export default ProjectsPage;
