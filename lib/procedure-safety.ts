import type { PillarPageData } from "./pillar-pages";

type SafetySource = { label: string; href: string };

export type ProcedureSafetyGuide = {
  title: string;
  emergencyNote?: string;
  jointWarning?: string;
  before: string;
  after: string;
  sources: SafetySource[];
};

export const emergencySigns = "for chest pain, trouble breathing, swelling of the tongue or throat, fainting, sudden weakness on one side or heavy bleeding.";
export const urgentSigns = "for fever, chills, increasing pain, spreading redness, warmth, worsening swelling or pus at the injection site.";
export const medicationAdvice = "tell your clinician about infections, allergies and all medicines, including blood thinners. Don’t change prescribed medicines on your own.";

const jointWarning = "for a hot, swollen joint or sudden severe joint pain, even without fever.";
const jointSource = { label: "NHS joint infection signs", href: "https://www.nhs.uk/conditions/septic-arthritis/" };
export const emergencySource = { label: "MedlinePlus emergency signs", href: "https://medlineplus.gov/ency/patientinstructions/000593.htm" };

export const procedureSafety: Partial<Record<PillarPageData["path"], ProcedureSafetyGuide>> = {
  "/prp-therapy-lafayette": {
    title: "PRP injection safety and aftercare",
    jointWarning,
    before: "Ask which pain relievers to use and whether to avoid ibuprofen or similar medicines around PRP.",
    after: "the treated area and the spot where blood was drawn may feel sore or bruised. Follow the plan for your joint or tendon. Ask when to restart exercises, increase lifting and return for a checkup.",
    sources: [
      { label: "Johns Hopkins on PRP risks", href: "https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/plateletrich-plasma-prp-treatment" },
      { label: "Royal National Orthopaedic Hospital PRP guide", href: "https://www.rnoh.nhs.uk/patients-and-visitors/patient-information-guides/platelet-rich-plasma-prp-blood-injection-patients-guide" },
      jointSource,
    ],
  },
  "/ozone-injection-therapy-lafayette": {
    title: "Ozone injection safety and aftercare",
    jointWarning,
    before: "FDA rules describe ozone as a toxic gas with no known medical use. Breathing it can harm your lungs. Ask what evidence exists for your injection site and what alternatives you have.",
    after: "brief soreness can occur. Follow the treating clinician’s instructions for activity and follow-up. Ask when you can put weight on a treated leg or return to work.",
    sources: [
      { label: "FDA ozone regulation", href: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-801/subpart-H/section-801.415" },
      { label: "Review of ozone studies for knee arthritis", href: "https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2024.1348028/full" },
      jointSource,
    ],
  },
  "/trigger-point-injections-lafayette": {
    title: "Trigger point injection safety and aftercare",
    emergencyNote: "After an injection near the chest or upper back, chest pain or shortness of breath can signal a collapsed lung, a rare complication.",
    before: "Ask what medicine will be injected and tell the clinician about past reactions to numbing medicine.",
    after: "your muscle may feel sore or bruised. Avoid heavy lifting or strenuous use of that muscle at first. Ask when to resume gentle stretches and how to build back up to your usual activities.",
    sources: [
      { label: "Memorial Sloan Kettering aftercare", href: "https://www.mskcc.org/cancer-care/patient-education/trigger-point-injections" },
      { label: "Cleveland Clinic trigger point guide", href: "https://my.clevelandclinic.org/health/treatments/17582-trigger-point-injection" },
      { label: "Clinical review of trigger point risks", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9116734/" },
    ],
  },
};
