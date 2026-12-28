import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";
import RelatedServices from "./RelatedServices";
import RelatedReading from "./RelatedReading";
import type { PillarPageData } from "@/lib/pillar-pages";
import JsonLd from "./JsonLd";
import { createServiceStructuredData, siteConfig } from "@/lib/seo";
import PublicPage from "./PublicPage";

const services = { name: "Services", href: "/services" } as const;

const pillars = [
  {
    title: "Chiropractic",
    href: "/chiropractic-adjustments-lafayette",
    description: "Assessment and joint care to support more comfortable movement.",
  },
  {
    title: "Physical Therapy",
    href: "/physical-therapy-lafayette",
    description: "Exercise and movement practice for daily life, work, and sport.",
  },
  {
    title: "Regenerative Medicine",
    href: "/regenerative-cellular-therapy-lafayette",
    description: "Selected options discussed with their evidence, risks, and alternatives.",
  },
] as const;

export default function PillarPageShell({ data, serviceName, showNewPatientLink, afterHero, procedureSafety, children }: {
  children?: ReactNode;
  data: PillarPageData;
  serviceName?: string;
  showNewPatientLink?: boolean;
  afterHero?: ReactNode;
  procedureSafety?: ReactNode;
}) {
  const educationSections = data.educationSections?.map((section, index) => ({ ...section, id: section.id ?? `care-detail-${index + 1}` }));

  const safetySection = educationSections?.find((section) => /More Evaluation|Additional Evaluation|Medical Evaluation|Urgent|Prompt Care|Escalate|Feels Like|Dose and Clinical Fit|Patient Experience|Preparation,|Evidence Is Still|Treatment and Follow|Product-Specific Clarity/.test(section.eyebrow ?? ""));

  const safetyId = procedureSafety ? "injection-safety" : safetySection?.id;
  const visitId = data.visitDetails?.rates ? "visit-pricing" : "plan-your-visit";
  const { streetAddress, addressLocality, addressRegion, postalCode } = siteConfig.address;

  return (
    <PublicPage currentPath={data.path} footer={<PillarFooter />}>
      {serviceName && (
        <JsonLd data={createServiceStructuredData({
          name: serviceName,
          cashRates: data.visitDetails?.rates,
          path: data.path,
          description: data.seoDescription,
          breadcrumbLabel: data.breadcrumbLabel,
          parent: services,
        })} />
      )}

      <section className={`overflow-hidden px-6 lg:px-8 ${serviceName ? "py-8 max-[375px]:pt-4 lg:py-12" : "py-16 lg:py-20"}`}>
        <div className="mx-auto max-w-7xl">
          <Breadcrumbs currentPage={data.breadcrumbLabel} parent={serviceName ? services : undefined} />

          <div className={`grid gap-12 lg:grid-cols-[1.1fr_.9fr] ${serviceName ? "mt-7 items-start max-[375px]:mt-4 lg:mt-10" : "mt-12 items-center"}`}>
            <div className={`min-w-0 max-w-3xl${serviceName ? " lg:pt-5" : ""}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#82601f]">
                {data.eyebrow}
              </p>
              <h1 className={`break-words font-serif leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-7xl ${serviceName ? "mt-4 text-[min(11vw,3rem)] text-balance" : "mt-6 text-5xl"}`}>
                {data.h1}
              </h1>
              <p className={`max-w-2xl text-[#12233f]/70 ${serviceName ? "mt-5 text-base leading-7 max-[375px]:mt-3 max-[375px]:leading-6 sm:text-lg sm:leading-8" : "mt-8 text-lg leading-8"}`}>
                {data.heroDescription}
              </p>
              <div className={`flex sm:flex-row ${data.visitDetails?.rates ? "flex-row gap-2 max-sm:[&>a]:grow max-sm:[&>a]:px-2 sm:gap-4" : "flex-col gap-4"} ${serviceName ? "mt-6 max-[375px]:mt-4" : "mt-10"}`}>
                <a
                  href="tel:+13375654200"
                  className="rounded-full bg-[#12233f] px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#1a3156]"
                >
                  {serviceName ? "Call 337-565-4200" : "Call to Schedule"}
                </a>
                <a
                  href="#what-to-expect"
                  className="rounded-full border border-[#12233f]/20 px-7 py-4 text-center text-sm font-semibold transition hover:border-[#b08d3b] hover:text-[#82601f]"
                >
                  {data.visitDetails?.rates ? "Visit steps" : data.path === "/physical-therapy-lafayette" ? "See how a PT evaluation works" : "What happens at a visit"}
                </a>
              </div>
              {data.visitDetails && (
                <section id={visitId} aria-labelledby="visit-details-title" className="mt-6 max-w-xl scroll-mt-24 border-y border-[#12233f]/15 py-5 max-sm:mt-4 max-sm:py-4">
                  <h2 id="visit-details-title" className="text-xs font-semibold uppercase tracking-[0.2em] text-[#82601f]">{data.visitDetails.heading}</h2>
                  {data.visitDetails.rates && (
                    <dl className="mt-3 space-y-2">
                      {data.visitDetails.rates.map(({ name, price }) => (
                        <div key={name} className="flex items-baseline justify-between gap-3">
                          <dt className="font-medium">{name}</dt>
                          <dd className="text-xl font-semibold tabular-nums text-[#153e35]">{`$${price}`}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="mt-3 text-sm leading-5 text-[#12233f]/80 sm:text-base sm:leading-6">{data.visitDetails.note}</p>
                </section>
              )}
              {serviceName && (
                <div className="mt-4 text-sm leading-6">
                  <p>{`${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`}</p>
                  <Link href="/#hours-directions" className="inline-flex min-h-11 items-center font-semibold text-[#6b4e17] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                    Hours &amp; Directions
                  </Link>
                </div>
              )}
              {safetyId && (procedureSafety || data.path === "/dry-needling-lafayette") && (
                <a href={`#${safetyId}`} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#6b4e17] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                  Aftercare and warning signs
                </a>
              )}
              {showNewPatientLink && (
                <Link href="/new-patients" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#6b4e17] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">
                  {data.path === "/physical-therapy-lafayette" ? "Plan your first visit at Relief Plus" : "What to expect at your first visit"}
                </Link>
              )}
              {data.bookingGuidance && (
                <div className="mt-6 rounded-2xl border border-[#12233f]/15 bg-white/60 p-5">
                  <h2 className="text-base font-semibold">Referrals and booking</h2>
                  <p className="mt-2 text-sm leading-6 text-[#12233f]/75">{data.bookingGuidance}</p>
                </div>
              )}
            </div>

            <aside className="min-w-0 overflow-hidden rounded-[2rem] bg-[#153e35] text-white">
              {data.featureImage && (
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={data.featureImage.src}
                      alt={data.featureImage.alt}
                      fill
                      sizes="(min-width: 1024px) 36vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: data.featureImage.objectPosition ?? "center" }}
                    />
                  </div>
                  {data.featureImage.caption && (
                    <figcaption className="border-b border-white/15 px-8 py-5 text-sm leading-6 text-white/72 sm:px-10">
                      {data.featureImage.caption}
                    </figcaption>
                  )}
                </figure>
              )}
              <div className="p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5b765]">
                Care at Relief Plus
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight">
                The right treatment starts with understanding the problem.
              </h2>
              <div className="mt-8 space-y-5">
                {data.heroPoints.map((point) => (
                  <div
                    key={point}
                    className="border-t border-white/15 pt-5 text-sm leading-6 text-white/72"
                  >
                    {point}
                  </div>
                ))}
              </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {afterHero}

      <nav aria-label="On this page" className="border-y border-[#12233f]/10 bg-white/55 px-6 py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <a href="#what-to-expect" className="underline underline-offset-4">Your assessment</a>
            <a href="#care-options" className="underline underline-offset-4">Treatment options</a>
            <a href="#common-questions" className="underline underline-offset-4">Common questions</a>
            {safetyId && <a href={`#${safetyId}`} className="underline underline-offset-4">Safety and when to seek care</a>}
          </div>
          {educationSections && <details className="mt-4 text-sm">
            <summary className="cursor-pointer py-2 font-semibold">{data.educationNavigationLabel ?? "Find self-care advice, risks, and when to seek medical care"}</summary>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {educationSections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="block py-1 underline decoration-[#b08d3b] underline-offset-4">{section.eyebrow}: {section.navigationTitle ?? section.title}</a></li>)}
            </ul>
          </details>}
        </div>
      </nav>

      {procedureSafety}

      {data.provider && (
        <section className="border-y border-[#12233f]/10 bg-white/45 px-6 py-10 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">Your Provider</h2>
              <p className="mt-3 leading-7 text-[#12233f]/70">{data.provider.description}</p>
            </div>
            <Link href={data.provider.href} className="inline-flex min-h-11 shrink-0 items-center font-semibold underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">
              Meet {data.provider.name} →
            </Link>
          </div>
        </section>
      )}

      {data.answerBlock && (
        <section className="px-6 py-20 lg:px-8" aria-labelledby="treatment-answer-heading">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">Treatment at a Glance</p>
            <h2 id="treatment-answer-heading" className="mt-5 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">{data.answerBlock.title ?? "What the treatment may support—and what it does not prove."}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <article className="rounded-[1.75rem] bg-[#153e35] p-7 text-white sm:p-8">
                <h3 className="font-serif text-2xl">{data.answerBlock.supportedTitle}</h3>
                <p className="mt-4 leading-7 text-white/72">{data.answerBlock.supportedText}</p>
              </article>
              <article className="rounded-[1.75rem] border border-[#12233f]/10 bg-white/60 p-7 sm:p-8">
                <h3 className="font-serif text-2xl">{data.answerBlock.limitsTitle}</h3>
                <p className="mt-4 leading-7 text-[#12233f]/68">{data.answerBlock.limitsText}</p>
              </article>
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#12233f] px-6 py-24 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5b765]">
              Understanding Your Symptoms
            </p>
            <h2 className="mt-5 break-words font-serif text-4xl leading-tight sm:text-5xl">
              {data.overviewTitle}
            </h2>
          </div>
          <div className="min-w-0 max-w-2xl space-y-6 break-words text-lg leading-8 text-white/72">
            {data.overviewParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="what-to-expect" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">
              Understanding Your Care
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              {data.serviceTitle}
            </h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-[#12233f]/10 bg-[#12233f]/10 lg:grid-cols-3">
            {data.serviceSteps.map((step, index) => (
              <div key={step.title} className="bg-[#f7f5ef] p-8">
                <p className="text-sm font-semibold text-[#82601f]">
                  0{index + 1}
                </p>
                <h3 className="mt-8 font-serif text-2xl">{step.title}</h3>
                <p className="mt-4 leading-7 text-[#12233f]/65">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e8e5dc] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">
              Individualized Evaluation
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              {data.whoTitle}
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-[#12233f]/65">
              {data.whoDescription}
            </p>
          </div>

          <div className="grid gap-x-8 sm:grid-cols-2">
            {data.considerations.map((item) => (
              <div key={item.title} className="border-b border-[#12233f]/15 py-5">
                <h3 className="font-serif text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#12233f]/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">
              Conditions Commonly Evaluated
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Care begins with a clear clinical picture.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#12233f]/65">
              {data.conditionsDescription}
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.conditions.map((condition) => (
              <Link
                key={condition.href}
                href={condition.href}
                className="rounded-2xl border border-[#12233f]/10 bg-white/55 p-5 font-serif text-lg transition hover:border-[#b08d3b] hover:text-[#82601f]"
              >
                {condition.title} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#153e35] px-6 py-24 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5b765]">
              One Integrated Clinic
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Three pillars. One individualized plan.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              {data.approachDescription}
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
            {(data.carePillars ?? pillars).map((pillar) => (
              <Link
                key={pillar.href}
                href={pillar.href}
                className={`p-8 transition hover:bg-white/10 ${
                  pillar.href === data.path ? "bg-white/10" : "bg-[#153e35]"
                }`}
              >
                <h3 className="font-serif text-2xl">{pillar.title}</h3>
                <p className="mt-4 leading-7 text-white/75">
                  {pillar.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {educationSections?.map((section, sectionIndex) => (
        <section
          key={section.title}
          id={section.id}
          className={`px-6 py-24 lg:px-8 ${
            sectionIndex % 2 === 0 ? "bg-[#f7f5ef]" : "bg-[#e8e5dc]"
          }`}
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">
                {section.eyebrow}
              </p>
              <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
                {section.title}
              </h2>
            </div>
            <div>
              {section.paragraphs && (
                <div className="space-y-5 text-lg leading-8 text-[#12233f]/70">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              )}
              {section.items && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <article key={item.title} className="rounded-2xl border border-[#12233f]/10 bg-white/55 p-6">
                      <h3 className="font-serif text-xl">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-[#12233f]/65">{item.description}</p>
                    </article>
                  ))}
                </div>
              )}
              {section.sources && (
                <div className="mt-8 border-t border-[#12233f]/10 pt-5 text-sm text-[#12233f]/68">
                  <span className="font-semibold text-[#12233f]/75">Evidence sources: </span>
                  {section.sources.map((source, index) => (
                    <span key={source.href}>
                      {index > 0 && " · "}
                      <a className="underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]" href={source.href} target="_blank" rel="noreferrer">{source.label}</a>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section id="care-options" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">
              Related Care
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Options to discuss after your assessment.
            </h2>
          </div>
          <RelatedServices services={data.relatedServices} />
        </div>
      </section>

      <section id="common-questions" className="bg-[#e8e5dc] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">
              Common Questions
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              What patients often ask.
            </h2>
          </div>

          <div>
            {data.faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-[#12233f]/15 py-6">
                <summary className="cursor-pointer list-none pr-8 font-serif text-xl marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-[#12233f]/65">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedReading path={data.path} />

      {data.pageSources && (
        <section className="border-t border-[#12233f]/10 px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#82601f]">{data.sourcesEyebrow ?? "Selected Clinical Sources"}</p>
            <h2 className="mt-4 font-serif text-3xl">{data.sourcesTitle ?? "Evidence used to inform this patient guide."}</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {data.pageSources.map((source) => (
                <li key={source.href} className="rounded-2xl border border-[#12233f]/10 bg-white/50 p-5">
                  <a href={source.href} target="_blank" rel="noreferrer" className="font-semibold underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">{source.label}</a>
                  <p className="mt-2 text-sm leading-6 text-[#12233f]/65">{source.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {data.showClinicalStandardsLink && (
        <section className="border-t border-[#12233f]/10 px-6 py-10 lg:px-8">
          <div className="mx-auto max-w-7xl text-sm leading-6 text-[#12233f]/65">
            <Link href="/clinical-standards-editorial-review" className="font-semibold text-[#12233f] underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">Learn how Relief Plus reviews clinical evidence and treatment information →</Link>
          </div>
        </section>
      )}

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#12233f] px-7 py-14 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-16 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5b765]">
              Ready to Begin?
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
              {data.ctaTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/70">
              {data.ctaDescription}
            </p>
          </div>
          <a
            href="tel:+13375654200"
            className="mt-8 inline-block rounded-full bg-[#d5b765] px-7 py-4 text-sm font-semibold text-[#12233f] lg:mt-0"
          >
            Call 337-565-4200
          </a>
        </div>
      </section>
      {children}
    </PublicPage>
  );
}

function PillarFooter() {
  return (
    <footer className="bg-[#0d1b30] px-6 py-12 text-white lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-serif text-3xl">
            Relief <span className="text-[#d5b765]">+</span>
          </div>
          <p className="mt-3 text-sm text-white/55">
            Chiropractic · Physical Therapy · Regenerative Medicine
          </p>
        </div>
        <nav aria-label="Patient information" className="flex flex-wrap gap-x-6 text-sm text-white/80 sm:justify-end">
          <Link href="/hipaa-notice-of-privacy-practices" className="py-3 hover:underline">HIPAA Notice</Link>
          <Link href="/good-faith-estimate" className="py-3 hover:underline">Good Faith Estimate</Link>
          <Link href="/privacy-policy" className="py-3 hover:underline">Website Privacy Policy</Link>
          <Link href="/" className="py-3 hover:underline">Return to homepage</Link>
        </nav>
      </div>
    </footer>
  );
}
