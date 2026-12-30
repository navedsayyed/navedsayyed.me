"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { saveHomeScrollPosition } from "@/components/layouts/route-scroll-restoration";

interface HomeDetailLinkProps {
  children: ReactNode;
  className?: string;
  href: string;
}

/**
 * Link from the home page into one of its detail routes (a project, a search case study).
 *
 * Saves where the reader was before leaving, and opts out of Next's own scroll handling so
 * RouteScrollRestoration can place both the detail page and the return trip. A plain <Link>
 * here lands the detail page at the home page's scroll offset instead of its top.
 */
const HomeDetailLink = ({ children, className, href }: HomeDetailLinkProps) => {
  return (
    <Link href={href} className={className} onClick={saveHomeScrollPosition} scroll={false}>
      {children}
    </Link>
  );
};

export default HomeDetailLink;
