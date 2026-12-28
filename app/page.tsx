import { dryNeedlingOnlyPrice, firstVisitPrice, standardFollowUpPrice } from "@/lib/dry-needling-visit";
import { clinicHours } from "@/lib/clinic-hours";
import { directions } from "@/lib/clinic-maps";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createPageMetadata, siteConfig, websiteJsonLd } from "@/lib/seo";
import JsonLd from "./components/JsonLd";
import ReviewCarousel from "./components/ReviewCarousel";
import BrandMark from "./components/BrandMark";
import PublicPage from "./components/PublicPage";

export const metadata: Metadata = createPageMetadata({
  title: "Chiropractor & Physical Therapy in Lafayette, LA | Relief Plus",
  description:
    "Relief Plus provides chiropractic, physical therapy, and regenerative medicine for patients in Lafayette, Carencro, and Acadiana.",
  path: "/",
});

const treatments = [
  {
    title: "Chiropractic Care",
    description:
      "Dr. Shawn D. Johnston, D.C., assesses joint and movement problems and uses adjustments when they fit your needs.",
    href: "/chiropractic-adjustments-lafayette",
  },
  {
    title: "Dry Needling",
    description:
      "Thin needles, without injected medicine, may help selected muscle pain as part of a movement and exercise plan.",
    href: "/dry-needling-lafayette",
  },
  {
    title: "Class IV Laser Therapy",
    description:
      "Light applied from outside the body may help some pain and soft-tissue problems. Benefits vary by condition.",
    href: "/class-iv-laser-therapy-lafayette",
  },
  {
    title: "Physical Therapy",
    description:
      "Jeanne Saucier, PT, guides exercises and movement practice to help you rebuild strength for daily life, work, or sport.",
    href: "/physical-therapy-lafayette",
  },
  {
    title: "Shockwave Therapy",
    description:
      "Sound-wave treatment may help certain persistent tendon and heel problems alongside exercise and activity changes.",
    href: "/shockwave-therapy-lafayette",
  },
  {
    title: "Regenerative Medicine",
    description:
      "Selected treatment options are considered under Dr. Ashton Reed’s medical oversight, with a discussion of evidence, risks, and alternatives.",
    href: "/regenerative-cellular-therapy-lafayette",
  },
];

const conditions = [
  { title: "Back Pain", href: "/back-pain-lafayette" },
  { title: "Sciatica", href: "/sciatica-treatment-lafayette" },
  { title: "Headaches", href: "/headache-treatment-lafayette" },
  { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
  { title: "Knee Pain", href: "/knee-pain-lafayette" },
  { title: "Hip Pain", href: "/hip-pain-lafayette" },
  { title: "Herniated Discs", href: "/herniated-disc-lafayette" },
  { title: "Pinched Nerves", href: "/pinched-nerve-lafayette" },
  { title: "Car Accident Injuries", href: "/car-accident-injuries-lafayette" },
  { title: "Sports Injuries", href: "/sports-injuries-lafayette" },
  { title: "Work Injuries", href: "/work-injury-lafayette" },
] as const;

export default function Home() {
  const { streetAddress, addressLocality, addressRegion, postalCode } = siteConfig.address;

  return (
    <PublicPage currentPath="/" footer={<HomeFooter />}>
      <JsonLd data={websiteJsonLd} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-8 sm:py-12 lg:min-h-[690px] lg:grid-cols-[1.08fr_.92fr] lg:gap-14 lg:px-8">
          <div className="flex max-w-3xl flex-col">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#82601f] sm:mb-6 sm:text-xs sm:tracking-[0.28em]">
              Chiropractic · Physical Therapy · Regenerative Medicine
            </p>

            <h1 className="max-w-4xl font-serif text-[min(11.5vw,2.65rem)] leading-[1.02] tracking-[-0.035em] text-[#12233f] sm:text-6xl xl:text-7xl">
              Chiropractic care &amp;
              <br />
              physical therapy
              <br />
              <span className="text-[#9a7428]">in Lafayette.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#12233f]/70 max-sm:order-last sm:mt-8 sm:text-lg sm:leading-8">
              Back, neck, or joint pain making your day harder? We help adults
              across Lafayette, Carencro, and Acadiana understand their symptoms
              and explore chiropractic care, physical therapy, or selected
              regenerative treatments. Call our Lafayette clinic to arrange a visit.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-8 xl:gap-x-6">
              <div className="flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 min-[360px]:gap-x-3 sm:w-auto sm:gap-x-5">
                <a
                  href="tel:+13375654200"
                  className="grow rounded-full bg-[#12233f] px-2 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#1a3156] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12233f] min-[360px]:px-4 sm:grow-0 sm:px-7"
                >
                  Call 337-565-4200
                </a>
                <a
                  href="#hours-directions"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline decoration-[#b08d3b] underline-offset-4 hover:text-[#6b4e17] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <svg aria-hidden="true" className="max-[360px]:hidden" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.75" />
                  </svg>
                  Hours &amp; Directions
                </a>
              </div>

              <Link
                href="#new-patient-questions"
                className="w-full rounded-full border border-[#12233f]/20 px-7 py-4 text-center text-sm font-semibold transition hover:border-[#b08d3b] hover:text-[#6b4e17] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto"
              >
                New here? Start here
              </Link>
            </div>

          </div>

          <div className="relative pb-32 sm:pb-28 lg:pb-20">
            <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] sm:min-h-[430px] lg:min-h-[560px]">
              <Image
                src="/relief-plus-hero-wide.webp"
                alt="Shawn D. Johnston, D.C., owner of Relief Plus"
                fill
                priority
                sizes="(min-width: 1024px) 43vw, 100vw"
                className="object-cover object-center"
              />

              <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#12233f]/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm sm:left-7 sm:top-7">
                Lafayette · Carencro · Acadiana
              </div>
            </div>

            <blockquote className="absolute bottom-0 left-3 right-3 z-10 rounded-[1.5rem] border border-[#12233f]/10 bg-[#f7f5ef]/95 px-6 py-6 shadow-[0_16px_40px_rgba(18,35,63,0.12)] backdrop-blur-sm sm:left-8 sm:right-8 sm:px-8 sm:py-7 lg:left-10 lg:right-[-2rem]">
              <span aria-hidden="true" className="block font-serif text-4xl leading-none text-[#9a7428]">“</span>
              <p className="-mt-2 font-serif text-[1.35rem] leading-snug text-[#12233f] sm:text-[1.6rem]">
                The goal isn’t more treatment. It’s finding the right treatment for the person in front of us.
              </p>
              <footer className="mt-4 border-t border-[#12233f]/10 pt-3">
                <cite className="not-italic">
                  <span className="block text-sm font-semibold text-[#12233f]">Shawn D. Johnston, D.C.</span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-[#82601f]">Owner, Relief Plus</span>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* FIRST-VISIT QUESTIONS */}
      <section id="new-patient-questions" aria-labelledby="new-patient-questions-title" className="scroll-mt-24 bg-[#12233f] px-6 py-12 text-white sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.23em] text-[#d5b765]">New to Relief Plus?</p>
          <h2 id="new-patient-questions-title" className="mt-3 font-serif text-3xl leading-tight sm:text-5xl">Three questions before your first visit.</h2>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            <article className="flex flex-col rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-6">
              <h3 className="font-serif text-2xl leading-tight">Can you help with my problem?</h3>
              <p className="mt-3 leading-7 text-white/85">We evaluate back, neck, and joint pain and problems that make it harder to move. Tell us what hurts and what you want to get back to. We’ll help you decide whether chiropractic care, physical therapy, or a referral is a good next step.</p>
              <Link href="/conditions-we-treat" className="mt-3 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#f3d58a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">See conditions we treat</Link>
            </article>
            <article className="flex flex-col rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-6">
              <h3 id="first-visit-cost" data-answer-section="" className="scroll-mt-16 font-serif text-2xl leading-tight">What will the first visit cost?</h3>
              <p className="mt-3 leading-7 text-white/85"><strong className="text-white">Cash prices</strong> are {`$${firstVisitPrice}`} for a first visit, {`$${standardFollowUpPrice}`} for a standard follow-up and $45 for an adjustment only. A <Link href="/dry-needling-lafayette#visit-pricing" className="font-semibold underline underline-offset-4">dry needling follow-up</Link> costs {`$${dryNeedlingOnlyPrice}`} for dry needling alone or {`$${standardFollowUpPrice}`} total with other treatments.</p>
              <p className="mt-2 leading-7 text-white/85"><strong className="text-white">Using insurance?</strong> If your deductible applies and you haven’t met it, a first visit is typically $121–$161 and follow-ups are typically $67–$89 each. Your actual cost depends on your plan and services.</p>
              <p className="mt-2 leading-7 text-white/85">For a physical therapy evaluation, injection or other specific service, <a href="tel:+13375654200" className="font-semibold underline underline-offset-4">call 337-565-4200</a> to confirm the fee and what it includes.</p>
              <a href="#visit-cost-details" className="mt-3 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#f3d58a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">See how insurance costs work</a>
            </article>
            <article className="flex flex-col rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-6">
              <h3 id="how-to-schedule" data-answer-section="" className="scroll-mt-16 font-serif text-2xl leading-tight">How do I get started?</h3>
              <p className="mt-3 leading-7 text-white/85">Call <a href="tel:+13375654200" className="font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">337-565-4200</a> to schedule. You don’t have to choose a treatment before you call. We’ll start by listening and examining what’s bothering you, then explain your options.</p>
              <p className="mt-3 leading-7 text-white/85"><strong className="text-white">Chiropractic:</strong> You don’t need a referral to schedule. Some insurance plans or programs may require authorization for coverage.</p>
              <p className="mt-2 leading-7 text-white/85"><strong className="text-white">Physical therapy with Medicare:</strong> Our office needs a referral from your treating provider for ongoing PT. Call before your first visit so we can help you with the paperwork.</p>
              <Link href="/new-patients" className="mt-3 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#f3d58a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">What to expect at your first visit</Link>
            </article>
          </div>
          <div id="visit-cost-details" aria-labelledby="visit-cost-details-title" role="region" className="mt-4 scroll-mt-24 rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-6">
            <h3 id="visit-cost-details-title" className="font-serif text-2xl leading-tight">How insurance works and what to budget</h3>
            <dl className="mt-4 grid gap-4 leading-7 text-white/85 lg:grid-cols-3">
              <div>
                <dt className="font-semibold text-white">Deductible</dt>
                <dd>The amount you pay for covered services that count toward your deductible before your plan starts sharing those costs. Some plans have a copay for certain visits even before you meet the deductible.</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Copay</dt>
                <dd>A fixed dollar amount your plan sets for a covered visit, such as $30.</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Coinsurance</dt>
                <dd>Your percentage of the amount your plan allows for a covered service, not a percentage of the clinic’s cash price or billed charge.</dd>
              </div>
            </dl>
            <p className="mt-5 leading-7 text-white/85"><strong className="text-white">After you meet your deductible:</strong> If your plan allows $80 for a covered follow-up and your coinsurance is 20%, you pay $16 ($80 × 20%) and your plan pays $64. If your plan uses a $30 copay instead, you pay $30 in that example. These examples are not quotes. Network status, benefits, and what’s covered can change your cost.</p>
            <p className="mt-3 leading-7 text-white/85"><strong className="text-white">Will I need more than one visit?</strong> Often, but not always. Physical therapy and chiropractic rehab can involve practicing movements or exercises over time. Repetition and consistency help you build strength and get more comfortable moving. After your evaluation, we’ll discuss how many visits may make sense, what you can do at home, and when we’ll reassess.</p>
            <div className="mt-3 flex flex-wrap gap-x-6">
              <a href="tel:+13375654200" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#f3d58a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Call 337-565-4200 to ask about your costs</a>
              <Link href="/good-faith-estimate" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#f3d58a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Request a self-pay Good Faith Estimate</Link>
              <a href="https://www.healthcare.gov/SBC-Glossary/" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#f3d58a] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">HealthCare.gov insurance glossary</a>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENTS */}
      <section id="treatments" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a7428]">
              What We Do
            </p>

            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Understand your care options.
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#12233f]/65">
              You do not need to choose a treatment before your visit.
              Chiropractic, physical therapy, and regenerative medicine serve
              different needs. Your examination helps determine whether one
              service or coordinated care is useful.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-[#12233f]/10 bg-[#12233f]/10 md:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment) => (
              <Link
                key={treatment.title}
                href={treatment.href}
                className="group bg-[#f7f5ef] p-8 transition hover:bg-white"
              >
                <div className="mb-12"><BrandMark className="text-xl" /></div>

                <h3 className="font-serif text-2xl">{treatment.title}</h3>

                <p className="mt-4 leading-7 text-[#12233f]/65">
                  {treatment.description}
                </p>

                <p className="mt-8 text-sm font-semibold text-[#12233f] transition group-hover:text-[#82601f]">
                  Learn more →
                </p>
              </Link>
            ))}
          </div>
          <Link
            href="/services"
            className="mt-6 inline-flex min-h-11 items-center text-base font-semibold text-[#12233f] underline decoration-[#b08d3b] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            View all treatments and services <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
      </section>

      {/* CLINIC IN MOTION */}
      <section className="px-6 pb-24 lg:px-8">
        <figure className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#12233f]/10 bg-white/50 shadow-[0_18px_50px_rgba(18,35,63,0.08)]">
          <div className="relative aspect-[4/5] min-h-[420px] sm:aspect-[16/10] lg:aspect-[16/8]">
            <Image
              src="/relief-plus-active-clinic-hallway.png"
              alt="Patients and clinic staff moving through the Relief Plus hallway"
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="font-serif text-xl text-[#12233f]">Care in motion at Relief Plus</span>
            <span className="text-sm text-[#12233f]/65">Serving Lafayette, Carencro, and Acadiana</span>
          </figcaption>
        </figure>
      </section>

      {/* CONDITIONS */}
      <section id="conditions" className="bg-[#e8e5dc] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a7428]">
              Conditions We Treat
            </p>

            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Helping you get back to moving with confidence.
            </h2>

            <p className="mt-6 max-w-xl leading-7 text-[#12233f]/65">
              Whether symptoms began suddenly or have been limiting you for
              months, our first goal is to understand what is happening and
              determine the most appropriate path forward.
            </p>

            <Link
              href="/conditions-we-treat"
              className="mt-8 inline-block text-sm font-semibold text-[#82601f]"
            >
              View all conditions →
            </Link>
          </div>

          <div className="grid gap-x-8 sm:grid-cols-2">
            {conditions.map((condition) => (
              <Link
                key={condition.href}
                href={condition.href}
                className="group flex min-h-16 cursor-pointer items-center justify-between gap-4 border-b border-[#12233f]/15 px-2 py-4 font-serif text-xl transition-colors duration-200 ease-out hover:bg-[#f7f5ef]/55 hover:text-[#82601f] focus-visible:rounded-lg focus-visible:bg-[#f7f5ef]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#82601f] sm:px-3"
              >
                <span>{condition.title}</span>
                <span aria-hidden="true" className="shrink-0 text-base text-[#82601f] transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ReviewCarousel />

      {/* DOCTOR / STORY */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.72fr_.72fr_1.1fr] lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a7428]">
              A Different Kind of Clinic
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Care should feel personal.
            </h2>

          </div>

          <figure className="overflow-hidden rounded-[2rem] border border-[#12233f]/10 bg-white/55">
            <div className="relative aspect-[4/5]">
              <Image
                src="/dr-shawn-johnston-patient-consultation.png"
                alt="Shawn D. Johnston, D.C., listening to a patient during a consultation at Relief Plus"
                fill
                sizes="(min-width: 1024px) 27vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm leading-6 text-[#12233f]/65">
              A visit begins with listening, an examination, and a clear explanation of your options.
            </figcaption>
          </figure>

          <div>
            <p className="text-lg leading-8 text-[#12233f]/68">
              Your visit should leave you with a clearer understanding of the
              problem and the next step. We explain why a treatment is being
              considered, what its limits are, and what progress could look like
              in the activities that matter to you.
            </p>

            <p className="mt-5 text-lg leading-8 text-[#12233f]/68">
              You can ask questions, discuss other options, or decline a
              treatment. As care progresses, changes in your symptoms and
              daily activities help us decide whether to continue or adjust the plan.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-block rounded-full border border-[#12233f]/20 px-6 py-3 text-sm font-semibold"
            >
              About Relief Plus
            </Link>
          </div>
        </div>
      </section>

      {/* Scheduling and clinic information */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#153e35] px-5 py-10 text-white sm:px-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-12 lg:py-14 xl:gap-16 xl:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5b765]">
              Ready to Begin?
            </p>

            <h2 className="mt-4 font-serif text-4xl text-balance sm:text-5xl">
              Let’s find the right next step.
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/70">
              Call Relief Plus to schedule an appointment or speak with our
              team.
            </p>

            <a
              href="tel:+13375654200"
              className="mt-6 inline-block rounded-full bg-[#d5b765] px-7 py-4 text-sm font-semibold text-[#12233f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Call 337-565-4200
            </a>
          </div>

          <div className="mt-9 border-t border-white/20 pt-8 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 xl:pl-16">
            <h2
              id="hours-directions"
              tabIndex={-1}
              className="scroll-mt-8 font-serif text-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-[360px]:text-2xl sm:text-4xl lg:scroll-mt-20"
            >
              Hours &amp; Directions
            </h2>
            <ul className="mt-4 divide-y divide-white/15 text-sm sm:text-base">
              {clinicHours.map(({ title, description }) => (
                <li key={title} className="flex flex-wrap items-baseline justify-between gap-x-3 py-2">
                  <span>{title}</span>{" "}
                  <span className="font-semibold tabular-nums">{description}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm leading-6 text-balance text-white/80">
              Open through lunch. Call to confirm holiday hours.
            </p>
            <a
              href={directions}
              className="mt-5 inline-block text-base leading-6 text-balance hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {`${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`}
              <span className="mt-1 block font-semibold text-[#e2c77d] underline underline-offset-4">
                Get directions <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </PublicPage>
  );
}

function HomeFooter() {
  return (
    <footer className="bg-[#0d1b30] px-6 py-14 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-serif text-3xl">
              Relief <span className="text-[#d5b765]">+</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">
              Chiropractic, physical therapy, and regenerative medicine for
              Lafayette, Carencro, and the Acadiana community.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
              Explore
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <p>
                <Link href="/chiropractic-adjustments-lafayette">
                  Chiropractic
                </Link>
              </p>
              <p>
                <Link href="/conditions-we-treat">Conditions</Link>
              </p>
              <p>
                <Link href="/about">About</Link>
              </p>
              <p>
                <Link href="/blog">Resources</Link>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
              Patient Information
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <p>
                <Link href="/hipaa-notice-of-privacy-practices">
                  HIPAA Notice of Privacy Practices
                </Link>
              </p>
              <p>
                <Link href="/good-faith-estimate">
                  Good Faith Estimate
                </Link>
              </p>
              <p>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </p>
              <p>
                <Link href="/faq-lafayette/condition-library">Condition Library</Link>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
              Contact
            </p>
            <div className="mt-5 space-y-3 text-sm text-white/75">
              <p>Relief Plus</p>
              <p><a href={directions} aria-label="Get directions to Relief Plus at 112 Arabian Dr. Lafayette, LA 70507">112 Arabian Dr.<br />Lafayette, LA 70507</a></p>
              <p><Link href="/chiropractor-carencro-la">Serving Lafayette and the Carencro area</Link></p>
              <p>
                <a href="tel:+13375654200" aria-label="Call Relief Plus at 337-565-4200">(337) 565-4200</a>
              </p>
              <p><a href="mailto:myreliefplus@gmail.com">myreliefplus@gmail.com</a></p>
              <p>
                <Link href="/contact">Contact Relief Plus</Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Relief Plus. All rights reserved.</p>

          <nav aria-label="Staff tools" className="flex flex-wrap items-center gap-5">
            <Link
              href="/time-card"
              className="text-white/55 transition hover:text-white/75"
            >
              Staff
            </Link>
            {/* The dashboard serves a standalone document with separate security headers. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/dashboard"
              className="text-white/55 transition hover:text-white/75"
            >
              Dashboard
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
