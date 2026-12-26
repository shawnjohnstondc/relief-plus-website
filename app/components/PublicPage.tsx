import type { ReactNode } from "react";
import { medicalBusinessJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

type PublicPageProps = {
  currentPath: string;
  children: ReactNode;
  className?: string;
  footer?: ReactNode;
};

export default function PublicPage({
  currentPath,
  children,
  className = "min-h-screen bg-[#f7f5ef] text-[#12233f]",
  footer = <SiteFooter />,
}: PublicPageProps) {
  return (
    <div className={className}>
      <JsonLd data={medicalBusinessJsonLd} />
      <a className="skip-navigation" href="#page-content">Skip to main content</a>
      <SiteHeader currentPath={currentPath} />
      <main id="page-content" tabIndex={-1}>
        {children}
      </main>
      {footer}
    </div>
  );
}
