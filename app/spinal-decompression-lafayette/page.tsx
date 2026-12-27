import JsonLd from "@/app/components/JsonLd";
import PillarPageShell from "@/app/components/PillarPageShell";
import { decompressionPage } from "@/lib/decompression-page";
import { createFaqStructuredData, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: decompressionPage.seoTitle,
  description: decompressionPage.seoDescription,
  path: decompressionPage.path,
});

export default function SpinalDecompressionPage() {
  return <>
    <JsonLd data={createFaqStructuredData(decompressionPage.faqs)} />
    <PillarPageShell serviceName="Nonsurgical Spinal Decompression" data={decompressionPage} />
  </>;
}
