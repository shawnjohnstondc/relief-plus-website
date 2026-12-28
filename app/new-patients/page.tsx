import { chiropracticCostAnswer, dryNeedlingCashDetails } from "@/lib/visit-pricing";
import { dryNeedlingDuration } from "@/lib/dry-needling-visit";
import { directions } from "@/lib/clinic-maps";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import PublicPage from "@/app/components/PublicPage";
import { vaCommunityCareFaq, vaCommunityCareFaqAnchor } from "@/lib/nov23-patient-answers";
import { chiropracticReferralGuidance, patientPhysicalTherapyReferralGuidance } from "@/lib/referral-guidance";
import { createBreadcrumbStructuredData, createPageMetadata } from "@/lib/seo";

const path = "/new-patients" as const;
const textLink = "font-semibold text-[#6b4e17] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";
const callButton = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#12233f] px-6 py-3 text-center text-sm font-semibold text-white hover:bg-[#1a3156] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12233f]";

export const metadata = createPageMetadata({
  title: "New Patients: Start Here",
  description: "Plan your first visit to Relief Plus in Lafayette. Learn what to bring, how referrals and costs work, and how to schedule by phone.",
  path,
});

export default function NewPatientsPage() {
  return (
    <PublicPage currentPath={path}>
      <JsonLd data={createBreadcrumbStructuredData(path, "New Patients")} />

      <div className="mx-auto max-w-4xl px-5 pb-16 pt-7 sm:px-8 sm:pt-10">
        <Breadcrumbs currentPage="New Patients" />

        <header className="mt-8 max-w-2xl sm:mt-12">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">New Patients: Start Here</h1>
          <p className="mt-4 text-base leading-7 text-[#12233f]/80 sm:text-lg">
            Not sure whether you need chiropractic care or <Link href="/physical-therapy-lafayette" className={textLink}>physical therapy</Link>? You don’t have to decide before you call. Tell us what’s getting in your way, and we’ll help you figure out where to start.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="tel:+13375654200" className={callButton}>Call to schedule: 337-565-4200</a>
            <a href={directions} className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#12233f]/25 px-6 py-3 text-sm font-semibold hover:border-[#82601f] focus-visible:outline-2 focus-visible:outline-offset-4">
              Get directions
            </a>
          </div>
          <p className="mt-3 text-sm text-[#12233f]/80">112 Arabian Dr., Lafayette, LA 70507</p>
          <div className="mt-5 text-sm leading-6 text-[#12233f]/85">
            <p className="font-semibold">Regular clinic hours</p>
            <dl className="mt-1 grid w-fit grid-cols-2 gap-x-4">
              <dt>Mon &amp; Wed</dt><dd>7:00 AM–4:00 PM</dd>
              <dt>Tue &amp; Thu</dt><dd>8:30 AM–4:00 PM</dd>
              <dt>Fri–Sun</dt><dd>Closed</dd>
            </dl>
            <p className="mt-1">We stay open through lunch. Call to confirm holiday hours.</p>
          </div>
          <a href="#costs" className={`mt-3 inline-flex min-h-11 items-center ${textLink}`}>Check costs and insurance</a>
        </header>

        <div className="mt-10 space-y-8 border-t border-[#12233f]/15 pt-8 sm:mt-12">
          <section aria-labelledby="first-visit">
            <h2 id="first-visit" className="font-serif text-2xl sm:text-3xl">What happens at my first visit?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              We’ll talk about your symptoms, health history, past care and what you want to get back to. Then we’ll examine what’s relevant, such as movement and nerve function. If it’s safe and appropriate, treatment can start at the first visit. An adjustment isn’t automatic.
            </p>
          </section>

          <section aria-labelledby="what-to-bring">
            <h2 id="what-to-bring" className="font-serif text-2xl sm:text-3xl">What should I bring?</h2>
            <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 leading-7 text-[#12233f]/80">
              <li>A list of your medications and notes about symptoms or previous care.</li>
              <li>Your insurance information if you’d like us to check your plan.</li>
              <li>If you already have outside X-rays or an MRI, let us know when you call. We’ll explain how to bring or share the images and report. Don’t send private records by ordinary email or through Ask Anything.</li>
            </ul>
          </section>

          <section aria-labelledby="referrals">
            <h2 id="referrals" className="font-serif text-2xl sm:text-3xl">Do I need a referral?</h2>
            <dl className="mt-4 max-w-3xl divide-y divide-[#12233f]/15 rounded-2xl border border-[#12233f]/15 bg-white/60 px-5">
              <div className="py-4">
                <dt className="font-semibold">Chiropractic</dt>
                <dd className="mt-1 leading-7 text-[#12233f]/80">{chiropracticReferralGuidance}</dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold">Physical therapy</dt>
                <dd className="mt-1 leading-7 text-[#12233f]/80">{patientPhysicalTherapyReferralGuidance}</dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold">VA Community Care</dt>
                <dd className="mt-1 leading-7 text-[#12233f]/80">{vaCommunityCareFaq.answer.replace(/^Yes\. /, "")} <Link href={vaCommunityCareFaqAnchor} className={textLink}>See the VA referral FAQ</Link>.</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="costs">
            <h2 id="costs" className="scroll-mt-24 font-serif text-2xl sm:text-3xl">How do I check insurance or cost?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              {chiropracticCostAnswer}
            </p>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              For <Link href="/dry-needling-lafayette#visit-pricing" className={textLink}>dry needling</Link>, {dryNeedlingCashDetails} {dryNeedlingDuration}
            </p>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              <Link href="/#first-visit-cost" className={textLink}>See cash prices and insurance examples</Link>. For a physical therapy evaluation, injection or other specific service, <a href="tel:+13375654200" className={textLink}>call 337-565-4200</a> to ask what’s included and what you may owe.
            </p>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              Using insurance? Have your card handy when you call. Ask whether your provider is in network for your plan and whether you need a referral or authorization. Coverage depends on your plan and the service.
            </p>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              Many insurance plans begin a new benefit year January 1, so your deductible or out-of-pocket amounts may start over. Employer plans can have a different reset date. Even if your insurance card looks the same, benefits, visit limits or authorization requirements can change. Call us with your current card to review expected costs. <Link href="/faq-lafayette/patient-questions#insurance" className={textLink}>See insurance questions and answers</Link> or <a href="https://www.healthcare.gov/glossary/benefit-year/" className={textLink}>learn about benefit years</a>.
            </p>
            <p className="mt-3 max-w-2xl leading-7 text-[#12233f]/80">
              If you’re paying without insurance, you can ask for a <Link href="/good-faith-estimate" className={textLink}>Good Faith Estimate</Link>.
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[#12233f]/15 pt-6">
          <a href="tel:+13375654200" className={callButton}>Call 337-565-4200</a>
        </div>
      </div>
    </PublicPage>
  );
}
