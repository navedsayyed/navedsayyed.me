import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShellWrapper from "@/components/layouts/page-shell";
import ShellWrapper from "@/components/layouts/shell-wrapper";
import { Button } from "@/components/ui/button";
import ScreenshotLightbox from "@/components/ui/extended/screenshot-lightbox";
import { DeveloperDetails } from "@/dev-constants/details";
import { SeoCases } from "@/dev-constants/seo";

interface SearchCasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SeoCases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: SearchCasePageProps) {
  const { slug } = await params;
  const item = SeoCases.find((c) => c.slug === slug);
  if (!item) return { title: "Not Found" };

  const siteUrl = DeveloperDetails.portfolio.replace(/\/$/, "");
  return {
    // Bare title — the root layout template appends "| Naved A. Sayyed"
    title: `SEO case study: ${item.site}`,
    description: item.headline,
    alternates: { canonical: `${siteUrl}/search/${slug}` },
    openGraph: {
      title: `SEO case study: ${item.site}`,
      description: item.headline,
      url: `${siteUrl}/search/${slug}`,
      type: "article",
    },
  };
}

export default async function SearchCasePage({ params }: SearchCasePageProps) {
  const { slug } = await params;
  const item = SeoCases.find((c) => c.slug === slug);
  if (!item) notFound();

  const siteUrl = DeveloperDetails.portfolio.replace(/\/$/, "");
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: `SEO case study: ${item.site}`,
        item: `${siteUrl}/search/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageShellWrapper bare contentClassName="flex flex-col">
        <ShellWrapper wide>
          <article className="px-2 py-10">
            {/* Plain "/" — an anchor like /#search would race scroll restoration for the
                same scroll position and win, dropping the reader at the section top instead
                of where they actually left off. */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back to portfolio
            </Link>

            <header className="mt-6 space-y-2">
              {item.period && (
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {item.period}
                </p>
              )}
              <h1 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {item.site}
              </h1>
              <p className="max-w-[68ch] text-base leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
            </header>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 rounded-xl border bg-card/40 p-5 sm:grid-cols-4">
              {item.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {m.label}
                  </dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums leading-none text-foreground">
                    {m.value}
                  </dd>
                  {m.note && (
                    <p className="mt-1 font-mono text-xs text-muted-foreground">{m.note}</p>
                  )}
                </div>
              ))}
            </dl>

            <section className="mt-8">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                What I did
              </h2>
              <ul className="space-y-3">
                {item.work.map((line) => (
                  <li
                    key={line}
                    className="relative max-w-[70ch] pl-5 text-sm leading-[1.75] text-muted-foreground before:absolute before:left-0 before:top-[0.72em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            {item.screenshots && item.screenshots.length > 0 && (
              <section className="mt-9">
                <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Evidence
                </h2>
                <ScreenshotLightbox screenshots={item.screenshots} projectTitle={item.site} />
                {item.screenshotNote && (
                  <p className="mt-2.5 max-w-[62ch] text-xs leading-relaxed text-muted-foreground">
                    {item.screenshotNote}
                  </p>
                )}
              </section>
            )}

            <div className="mt-9 border-t pt-6">
              <Button asChild variant="outline" size="sm" className="rounded-md">
                <Link href={item.url} target="_blank" rel="noreferrer noopener">
                  Visit {item.site}
                  <ExternalLink className="size-3.5" />
                </Link>
              </Button>
            </div>
          </article>
        </ShellWrapper>

        {/* Same reasoning as the project pages: no previous/next between case studies,
            because nobody arrives here mid-sequence. */}
        <ShellWrapper wide>
          <nav aria-label="More work" className="px-2 pb-16">
            <div className="flex flex-wrap gap-2 border-t pt-6">
              <Button asChild variant="outline" size="sm" className="rounded-md">
                <Link href="/">Back to portfolio</Link>
              </Button>
            </div>
          </nav>
        </ShellWrapper>
      </PageShellWrapper>
    </>
  );
}
