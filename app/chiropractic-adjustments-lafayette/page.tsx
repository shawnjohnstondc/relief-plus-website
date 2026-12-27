import type { Metadata } from "next";
import PillarPageShell from "@/app/components/PillarPageShell";
import { chiropracticPage } from "@/lib/pillar-pages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: chiropracticPage.seoTitle,
  description: chiropracticPage.seoDescription,
  path: chiropracticPage.path,
});

export default function ChiropracticAdjustmentsPage() {
  return (
    <PillarPageShell serviceName={chiropracticPage.seoTitle} data={chiropracticPage} showNewPatientLink />
  );
}
