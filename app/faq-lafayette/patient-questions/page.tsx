import FindOnPage from '../FindOnPage';
import { neckImagingAskAnswers } from "@/lib/neck-imaging-answers";
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import JsonLd from '@/app/components/JsonLd';
import { conflictingAddressFaq, outsideRecordsFaq, sciaticaDrivingFaq, vaCommunityCareFaq } from '@/lib/nov23-patient-answers';
import { answerGroups, libraryPath } from '@/lib/site-answers/library';
import { createFaqStructuredData, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Patient Questions & Answers',
  description: 'Specific answers about Relief Plus hours, first visits, insurance, treatments and care for common muscle, joint and nerve concerns.',
  path: libraryPath,
});

const approvedAnswerAnchors = new Set([vaCommunityCareFaq.question, sciaticaDrivingFaq.question, conflictingAddressFaq.question, outsideRecordsFaq.question, ...neckImagingAskAnswers.map(({ question }) => question)]);

export default function PatientQuestionsPage() {
  return <main className="min-h-screen bg-[#f7f5ef] text-[#12233f]">
    <JsonLd data={createFaqStructuredData([vaCommunityCareFaq, ...neckImagingAskAnswers])} />
    <SiteHeader currentPath={libraryPath} />
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <Link href="/faq-lafayette" className="text-sm text-[#82601f] underline underline-offset-4">← Frequently asked questions</Link>
      <h1 className="mt-8 font-serif text-5xl tracking-tight sm:text-6xl">A little more detail.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-[#12233f]/75">Practical answers about visiting Relief Plus, your care options and what to expect. Choose a topic or browse the questions below.</p>
      <p className="mt-4 leading-7"><Link href="/faq-lafayette/condition-library" className="text-[#82601f] underline underline-offset-4">Browse the condition library</Link> for plain-language definitions, symptoms and general care.</p>
      <FindOnPage label="Find a question" example="Try Friday hours, PT cost or referral" />
      <nav aria-label="Question topics" className="my-10 flex flex-wrap gap-x-6 gap-y-3 border-y border-[#12233f]/15 py-6">
        {answerGroups.map(group => <a key={group.id} href={`#${group.id}`} className="text-sm underline underline-offset-4">{group.title}</a>)}
      </nav>
      {answerGroups.map(group => <section id={group.id} key={group.id} className="scroll-mt-24 py-10">
        <h2 className="mb-8 font-serif text-3xl sm:text-4xl">{group.title}</h2>
        <div className="divide-y divide-[#12233f]/15">
          {group.items.map((item, index) => {
            const anchor = `${group.id}-${index + 1}`;
            const linkToQuestion = group.id === 'insurance' || group.id === 'first-visit' || group.id === 'ankle-instability' || group.id === 'walking-leg-pain' || approvedAnswerAnchors.has(item.question);
            return <article key={item.question} id={linkToQuestion ? undefined : anchor} tabIndex={linkToQuestion ? undefined : -1} className="scroll-mt-24 py-7">
            <h3 id={linkToQuestion ? anchor : undefined} tabIndex={linkToQuestion ? -1 : undefined} data-find-entry="" data-answer-questions={JSON.stringify(item.aliases)} className={linkToQuestion ? "scroll-mt-24 text-lg font-semibold leading-7" : "text-lg font-semibold leading-7"}>{item.question}</h3>
            {item.answer.split('\n\n').map(paragraph => <p key={paragraph} className="mt-3 max-w-3xl leading-7 text-[#12233f]/80">{paragraph}</p>)}
            <div className={item.extraLink ? "mt-3 flex flex-wrap gap-x-4 gap-y-2" : "mt-3"}><Link href={item.source} className="text-xs text-[#82601f] underline underline-offset-4">More detail</Link>{item.extraLink && <Link href={item.extraLink.href} className="text-xs text-[#82601f] underline underline-offset-4">{item.extraLink.label}</Link>}</div>
          </article>; })}
        </div>
      </section>)}
    </div>
    <SiteFooter />
  </main>;
}
