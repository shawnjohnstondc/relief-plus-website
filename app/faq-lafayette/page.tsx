import {
  carencroSciaticaAnswer, chiropracticCostAnswer, chiropracticCostQuestion,
  combinedCareAnswer, lafayetteShockwaveAnswer, noReferralAnswer,
} from "@/lib/visit-pricing";
import { newYearDeductibleAnswer, outerHipPainAnswers } from "@/lib/outer-hip-pain-blog-post";
import { dryNeedlingCostFaq } from "@/lib/dry-needling-visit";
import { chiropracticReferralGuidance, patientPhysicalTherapyReferralGuidance } from "@/lib/referral-guidance";
import Link from "next/link";
import { neckImagingFaqs } from "@/lib/neck-imaging-answers";
import { vaCommunityCareFaqAnchor } from "@/lib/nov23-patient-answers";
import InfoPageShell from "@/app/components/InfoPageShell";
import JsonLd from "@/app/components/JsonLd";
import { createBreadcrumbStructuredData, createFaqStructuredData, createPageMetadata } from "@/lib/seo";

const path = "/faq-lafayette" as const;
const categories = [
  { eyebrow: "Getting Started", title: "Planning your first conversation.", items: [
    { question: "Do I need to know which treatment I need?", answer: "No. Tell us what hurts, what is difficult, and what you want to get back to. An assessment helps determine whether chiropractic, physical therapy, a selected medical option, or a referral fits your needs.", href: "/services", actionLabel: "Compare services at Relief Plus" },
    { question: "What should I bring or be ready to discuss?", answer: "Be prepared to discuss symptom history, relevant health information, medications, prior care, imaging you already have, and the activities you want to improve. Call the clinic for current paperwork instructions." },
    { question: chiropracticCostQuestion, answer: chiropracticCostAnswer, href: "/#first-visit-cost", actionLabel: "Compare cash prices and insurance examples" },
    { question: newYearDeductibleAnswer.question, answer: newYearDeductibleAnswer.answer, href: newYearDeductibleAnswer.source, actionLabel: "Check costs and insurance" },
    { question: "Which insurance plans does Relief Plus accept?", answer: "Insurance benefits and network participation vary by your exact plan, provider and service. Call Relief Plus before your visit to verify current participation, referral or authorization requirements, and expected patient responsibility. A carrier name alone does not establish in-network status or guarantee coverage or payment." },
    { question: "Do I need a referral for chiropractic care?", answer: chiropracticReferralGuidance, href: vaCommunityCareFaqAnchor, actionLabel: "Using VA Community Care? See referral steps" },
    { question: "Do I need a referral for physical therapy?", answer: patientPhysicalTherapyReferralGuidance },
  ] },
  { eyebrow: "Provider Roles", title: "Who provides care at Relief Plus?", items: [
    { question: "Where can I get chiropractic care and physical therapy under one roof?", answer: combinedCareAnswer, href: "/services", actionLabel: "Explore both services" },
    { question: "What are the providers’ roles?", answer: "Dr. Johnston provides chiropractic care and assesses muscle, joint, and movement concerns. Jeanne Saucier, PT, guides physical therapy to rebuild movement and strength. Dr. Reed provides medical oversight and decision-making for the regenerative medicine program. Not every patient sees all three." },
    { question: "Does Dr. Reed perform every advanced procedure?", answer: "No. Dr. Reed provides medical oversight and clinical decision-making for the regenerative medicine program, but this does not mean he sees every advanced-care patient or performs every procedure. The clinic can explain the responsible provider and process for a specific service." },
  ] },
  { eyebrow: "Chiropractic", title: "Questions about chiropractic care.", items: [
    { question: "Does every chiropractic visit include an adjustment?", answer: "No. Treatment should follow the examination, clinical appropriateness, patient preference, and response. Education, exercise, physical therapy, referral, or another approach may be more appropriate.", href: "/chiropractic-adjustments-lafayette", actionLabel: "How Dr. Johnston evaluates you" },
    { question: "Is chiropractic only for the spine?", answer: "No. An assessment may include the spine, arms, legs, and the way you move when those areas are relevant to your symptoms." },
  ] },
  { eyebrow: "Physical Therapy", title: "Questions about rehabilitation.", items: [
    { question: "What does physical therapy focus on?", answer: "Physical therapy helps you build movement, strength, and endurance for activities such as walking, lifting, working, or playing a sport. The starting point and pace depend on your needs.", href: "/physical-therapy-lafayette", actionLabel: "What to expect at your first PT visit" },
    { question: "Can physical therapy work alongside chiropractic?", answer: "Yes, when each has a clear role. They may also be used independently depending on the condition and examination." },
  ] },
  { eyebrow: "Dry Needling", title: "Questions about dry needling.", items: [
    { question: "Who offers dry needling in Lafayette without a referral?", answer: noReferralAnswer, href: "/dry-needling-lafayette", actionLabel: "Meet your provider and see what happens at a visit" },
    { ...dryNeedlingCostFaq, href: "/dry-needling-lafayette#visit-pricing", actionLabel: "See prices and how long to plan for your visit" },
    { question: "Is dry needling an injection?", answer: "No. Dry needling uses a thin, solid filament needle and does not inject medication.", href: "/trigger-point-injections-lafayette", actionLabel: "Compare dry needling and trigger point injections" },
    { question: "Does dry needling replace exercise?", answer: "Usually not when the goal requires greater strength, movement, or load tolerance. It may create a more comfortable opportunity for active care.", href: "/dry-needling-lafayette", actionLabel: "What to expect from dry needling" },
  ] },
  { eyebrow: "Laser", title: "Questions about Class IV laser.", items: [
    { question: "What does laser treatment feel like?", answer: "Patients commonly report little sensation or comfortable warmth. The experience depends on the device settings, area, and protocol, and eye protection is required.", href: "/class-iv-laser-therapy-lafayette", actionLabel: "Explore Class IV laser therapy" },
  ] },
  { eyebrow: "Shockwave", title: "Questions about acoustic-wave care.", items: [
    { question: "Which Lafayette clinics offer shockwave therapy?", answer: lafayetteShockwaveAnswer, href: "/shockwave-therapy-lafayette#what-to-expect", actionLabel: "See what a shockwave visit involves" },
    { question: "What is shockwave commonly considered for?", answer: "It is commonly studied for persistent plantar-fascia and selected tendon problems. Diagnosis, symptom duration, equipment, and loading plan matter.", href: "/shockwave-therapy-lafayette", actionLabel: "How shockwave therapy works" },
  ] },
  { eyebrow: "Advanced Options", title: "PRP, ozone, and regenerative medicine.", items: [
    { question: "Are PRP, ozone, and cellular therapies the same?", answer: "No. They are distinct procedures with different evidence, risks, product questions, and regulatory considerations.", href: "/prp-therapy-lafayette", actionLabel: "What to ask before a PRP injection" },
    { question: "Is every patient a candidate for regenerative medicine?", answer: "No. Candidacy depends on the exact option, diagnosis, examination, health context, evidence, goals, risks, and reasonable alternatives.", href: "/regenerative-cellular-therapy-lafayette", actionLabel: "Review evidence, risks and alternatives" },
  ] },
  { eyebrow: "Neck Pain", title: "Questions about neck collars and MRI.", items: neckImagingFaqs },
  { eyebrow: "Hip Pain", title: "Questions about outer hip pain.", items: outerHipPainAnswers.map(({ question, answer, source }) => ({ question, answer, href: source, actionLabel: "Read our outer hip pain guide" })) },
  { eyebrow: "Scheduling + Location", title: "Visiting Relief Plus.", items: [
    { question: "Who treats sciatica near Carencro?", answer: carencroSciaticaAnswer, href: "/sciatica-treatment-lafayette", actionLabel: "Learn about sciatica and when to seek care" },
    { question: "How do I schedule?", answer: "Call Relief Plus at 337-565-4200. This website does not offer online booking." },
    { question: "Where is Relief Plus?", answer: "The clinic’s published address is 112 Arabian Dr., Lafayette, Louisiana 70507." },
  ] },
];
const faqItems = categories.flatMap((category) => category.items);
export const metadata = createPageMetadata({ title: "Relief Plus FAQ in Lafayette, LA", description: "Find chiropractic cash prices, referral requirements, dry needling, physical therapy, shockwave and sciatica care at Relief Plus in Lafayette near Carencro.", path });
export default function Page() { return <><JsonLd data={createBreadcrumbStructuredData(path, "Frequently Asked Questions")} /><JsonLd data={createFaqStructuredData(faqItems)} /><InfoPageShell path={path} breadcrumbLabel="FAQ" eyebrow="Frequently Asked Questions" title="Clear answers before care begins." description="Find answers about your first visit, provider roles, treatments, and scheduling. For questions about your own health, insurance benefits, or current availability, call the clinic." sections={categories.map((category) => ({ eyebrow: category.eyebrow, title: category.title, items: category.items.map((item) => ({ title: item.question, description: item.answer, href: item.href, actionLabel: item.actionLabel })) }))} cta={{ title: "Have a question specific to you?", description: "Call Relief Plus at 337-565-4200 for scheduling and current clinic information." }} ><div className="mx-auto max-w-7xl px-6 py-8 lg:px-8"><Link href="/faq-lafayette/patient-questions" className="text-sm text-[#82601f] underline underline-offset-4">More patient questions and answers</Link></div></InfoPageShell></> }
