import InfoPageShell from "@/app/components/InfoPageShell";
import JsonLd from "@/app/components/JsonLd";
import { createBreadcrumbStructuredData, createPageMetadata } from "@/lib/seo";

const path = "/services" as const;
export const metadata = createPageMetadata({
  title: "Treatments & Services in Lafayette, LA",
  description: "Compare care at Relief Plus in Lafayette, LA. Explore chiropractic, physical therapy, dry needling, laser, shockwave, spinal decompression and injections.",
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd data={createBreadcrumbStructuredData(path, "Services")} />
      <InfoPageShell
        path={path}
        breadcrumbLabel="Services"
        eyebrow="Care at Relief Plus"
        title="Treatment options in Lafayette, LA"
        description="Explore the options below, or call us and describe what hurts. We can help you plan a first visit."
        sections={[
          { jumpLink: { id: "care", label: "Chiropractic, physical therapy and medical care" }, eyebrow: "Where to start", title: "Who will I see?", items: [
            { title: "Chiropractic", description: "Dr. Shawn D. Johnston, D.C., assesses muscle and joint concerns and provides chiropractic care when appropriate.", href: "/chiropractic-adjustments-lafayette" },
            { title: "Physical Therapy", description: "Jeanne Saucier, PT, guides exercise and movement practice to build strength for daily life, work, and sport.", href: "/physical-therapy-lafayette" },
            { title: "Regenerative Medicine", description: "Selected options are considered under Dr. Ashton Reed’s medical oversight, with discussion of evidence, risks, and alternatives.", href: "/regenerative-cellular-therapy-lafayette" },
          ], paragraphs: ["Your first visit depends on your needs. You may see one clinician or have a plan that involves more than one type of care."] },
          { jumpLink: { id: "treatments", label: "Decompression, dry needling, laser and shockwave" }, eyebrow: "Treatment guides", title: "What does each treatment involve?", items: [
            { title: "Spinal Decompression", description: "Table-based traction, with an explanation of the evidence, limits, and alternatives before a treatment decision.", href: "/spinal-decompression-lafayette" },
            { title: "Dry Needling", description: "Dr. Johnston uses a thin needle in a muscle without injecting medicine. Learn what you may feel and what to watch for afterward.", href: "/dry-needling-lafayette" },
            { title: "Class IV Laser Therapy", description: "Light applied from outside the body may help some pain and soft-tissue problems. Results vary.", href: "/class-iv-laser-therapy-lafayette" },
            { title: "Shockwave Therapy", description: "Sound-wave energy delivered through an applicator may help selected persistent tendon or heel pain.", href: "/shockwave-therapy-lafayette" },
          ] },
          { jumpLink: { id: "injections", label: "PRP, ozone and trigger point injections" }, eyebrow: "Injections", title: "What goes into an injection?", items: [
            { title: "PRP Therapy", description: "An injection prepared from your own blood, considered for some joint or tendon conditions with uncertain benefit.", href: "/prp-therapy-lafayette" },
            { title: "Ozone Injection Therapy", description: "An oxygen-ozone mixture injected into a selected area. Evidence and risks depend on the condition and procedure.", href: "/ozone-injection-therapy-lafayette" },
            { title: "Trigger-Point Injections", description: "Medication injected into a selected muscle area when the assessment supports a muscle-related source of pain.", href: "/trigger-point-injections-lafayette" },
          ] },
          { jumpLink: { id: "wellness", label: "Body contouring" }, eyebrow: "Wellness", title: "Body contouring", paragraphs: ["InvisaRED is a separate wellness service for people with body composition goals. It does not treat disease. Results vary."], items: [
            { title: "InvisaRED Body Contouring", description: "Review the service scope, realistic expectations, and questions to discuss before deciding whether it fits your goals.", href: "/invisared-weight-loss-lafayette" },
          ] },
        ]}
        cta={{ title: "Not sure which service fits?", description: "Call Relief Plus to talk about the problem you want evaluated. You can ask about costs, referrals and scheduling." }}
      />
    </>
  );
}
