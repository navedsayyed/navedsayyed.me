import { ArrowUpRight } from "lucide-react";
import ShellWrapper from "@/components/layouts/shell-wrapper";
import HomeDetailLink from "@/components/main/home-detail-link";
import { SeoCases } from "@/dev-constants/seo";

/**
 * Summary only. Each card shows the headline numbers and links to the full write-up,
 * the same way the Work section links to a project page.
 */
const DeveloperSeo = () => {
  return (
    <ShellWrapper wide>
      <div className="px-2 py-10" id="search">
        <header className="mb-6 space-y-1">
          <h2 className="text-2xl font-medium tracking-tight text-foreground">Search</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Getting the work found. Every number below is straight from Search Console.
          </p>
        </header>

        <div className="flex flex-col gap-3">
          {SeoCases.map((item) => (
            <HomeDetailLink
              key={item.slug}
              href={`/search/${item.slug}`}
              className="group rounded-xl border bg-card/40 p-4 transition-colors hover:border-foreground/25 hover:bg-card/70 sm:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="inline-flex items-center gap-1 text-[15px] font-medium text-foreground">
                  {item.site}
                  <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-foreground" />
                </h3>
                {item.period && (
                  <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                )}
              </div>

              <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                {item.headline}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
                {item.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {m.label}
                    </dt>
                    <dd className="mt-0.5 font-mono text-lg tabular-nums leading-none text-foreground">
                      {m.value}
                      {m.note && (
                        <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                          {m.note}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </HomeDetailLink>
          ))}
        </div>
      </div>
    </ShellWrapper>
  );
};

export default DeveloperSeo;
