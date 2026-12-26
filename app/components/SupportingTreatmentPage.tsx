import JsonLd from "./JsonLd";
import ProcedureSafety from "./ProcedureSafety";
import { procedureSafety } from "@/lib/procedure-safety";
import PillarPageShell from "./PillarPageShell";
import type { PillarPageData } from "@/lib/pillar-pages";
import { createServiceStructuredData } from "@/lib/seo";
import { treatmentAnswerBlocks, treatmentEducation, treatmentResearch } from "@/lib/treatment-education";

export default function SupportingTreatmentPage({
  data,
}: {
  data: PillarPageData;
}) {
  const safety = procedureSafety[data.path];
  return (
    <>
      <JsonLd
        data={createServiceStructuredData({
          name: data.seoTitle,
          description: data.seoDescription,
          path: data.path,
        })}
      />
      <PillarPageShell
        procedureSafety={safety && <ProcedureSafety safety={safety} />}
        data={{
          ...data,
          educationSections: treatmentEducation[data.path],
          answerBlock: treatmentAnswerBlocks[data.path],
          showClinicalStandardsLink: [
            "/prp-therapy-lafayette",
            "/ozone-injection-therapy-lafayette",
            "/trigger-point-injections-lafayette",
            "/class-iv-laser-therapy-lafayette",
            "/shockwave-therapy-lafayette",
          ].includes(data.path),
          pageSources: treatmentResearch[data.path],
          sourcesEyebrow: "Selected Research",
          sourcesTitle: "Research informing this treatment guide.",
        }}
      />
    </>
  );
}
