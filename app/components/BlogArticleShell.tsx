import { Fragment } from "react";
import Link from "next/link";
import { defaultArticleDisclaimer } from "@/lib/article-reading-time";
import { clinicalReviewTime, johnstonReviewer } from "@/lib/article-review";
import type { BlogParagraph, BlogPost } from "@/lib/blog-posts";
import { createBlogPostingStructuredData } from "@/lib/seo";
import ArticleCover from "./ArticleCover";
import RelatedReading from "./RelatedReading";
import JsonLd from "./JsonLd";
import PublicPage from "./PublicPage";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "America/Chicago",
});

function RichText({ content }: { content: BlogParagraph }) {
  if (typeof content === "string") return content;
  return content.map((part, index) => typeof part === "string"
    ? <span key={`${part}-${index}`}>{part}</span>
    : part.href.startsWith("/")
      ? <Link key={`${part.href}-${index}`} href={part.href} className="font-medium text-[#12233f] underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">{part.text}</Link>
      : part.href.startsWith("#")
        ? <a key={`${part.href}-${index}`} href={part.href} className="font-medium text-[#12233f] underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">{part.text}</a>
      : <a key={`${part.href}-${index}`} href={part.href} target="_blank" rel="noreferrer" className="font-medium text-[#12233f] underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">{part.text}</a>);
}

export default function BlogArticleShell({ post }: { post: BlogPost }) {
  const reviewer = post.reviewedBy;
  const sameAuthor = reviewer && post.author?.href === reviewer.href;
  const reviewed = reviewer && post.lastReviewed ? clinicalReviewTime(post.lastReviewed) : null;
  return (
    <PublicPage currentPath={post.path}>
      <JsonLd
        data={createBlogPostingStructuredData({
          headline: post.title,
          title: post.seoTitle,
          description: post.description,
          path: post.path,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          author: post.author,
          contributor: post.contributor,
          reviewedBy: post.reviewedBy,
          lastReviewed: post.lastReviewed,
        })}
      />

      <header className="px-6 pb-10 pt-8 lg:px-8 lg:pb-16">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-sm text-[#12233f]/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#82601f]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/blog" className="hover:text-[#82601f]">Patient Education</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#12233f]">{post.category}</li>
            </ol>
          </nav>
          <div className="mt-8 grid items-center gap-7 lg:mt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[.28em] text-[#82601f]">{post.category}</p>
              <h1 className="mt-6 break-words font-serif text-4xl leading-[1.08] tracking-[-.035em] sm:text-5xl xl:text-6xl">{post.title}</h1>
              {reviewer && (
                <p className="mt-5 border-l-2 border-[#b08d3b] pl-4 text-sm leading-6">
                  {sameAuthor ? "Written and clinically reviewed by " : "Clinically reviewed by "}
                  <Link href={reviewer.href} className="font-semibold underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">{reviewer.name}</Link>
                  {reviewer.href === johnstonReviewer.href && (
                    <span className="block text-[#12233f]/75">Founder of Relief Plus · Lafayette, Louisiana</span>
                  )}
                </p>
              )}
              <p className="mt-5 max-w-3xl text-lg leading-8 sm:text-xl text-[#12233f]/75">{post.summary}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#12233f]/10 pt-4 text-sm leading-6 text-[#12233f]/80">
                {!sameAuthor && <span>By <Link href={post.author?.href ?? "/clinical-standards-editorial-review"} className="underline decoration-[#b08d3b] underline-offset-4">{post.author?.name ?? "Relief Plus Editorial"}</Link></span>}
                {post.contributor && <span>{post.contributor.role}: <Link href={post.contributor.href} className="underline decoration-[#b08d3b] underline-offset-4">{post.contributor.name}</Link></span>}
                <span>Published <time dateTime={post.datePublished}>{dateFormatter.format(new Date(post.datePublished))}</time></span>
                {post.dateModified && <span>Updated <time dateTime={post.dateModified}>{dateFormatter.format(new Date(post.dateModified))}</time></span>}
                {reviewed && <span>Clinically reviewed <time dateTime={post.lastReviewed} title={reviewed.clock}>{reviewed.label}</time></span>}
                <span>{post.readTime}</span>
                <Link href="/clinical-standards-editorial-review" className="underline decoration-[#b08d3b] underline-offset-4">Our review process</Link>
              </div>
            </div>
            <ArticleCover path={post.path} />
          </div>
        </div>
      </header>

      <div className="bg-[#e8e5dc] px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
          <article className="rounded-[2rem] border border-[#12233f]/10 bg-[#f7f5ef] min-w-0 break-words px-5 py-10 sm:px-12 lg:px-16">
            <div className="rounded-2xl border-l-4 border-[#b08d3b] bg-white/70 p-6">
              <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#82601f]">Key takeaway</p>
              <p className="mt-3 text-lg leading-8">{post.takeaway}</p>
            </div>
            {post.scopeNote && (
              <aside className="mt-6 rounded-2xl border border-[#12233f]/10 bg-[#e8e5dc] p-6" aria-label="Scope of care">
                <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#82601f]">Scope of care</p>
                <p className="mt-3 leading-7 text-[#12233f]/75">{post.scopeNote}</p>
              </aside>
            )}
            <div className="mt-12 space-y-14">
              {post.sections.map((section) => (
                <section key={section.heading} className={section.clinicalPerspective ? "rounded-2xl border border-[#b08d3b]/30 bg-white/60 p-6 sm:p-8" : undefined}>
                  {section.clinicalPerspective && <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-[#82601f]">Clinical perspective</p>}
                  <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">{section.heading}</h2>
                  <div className="mt-5 space-y-5 text-[1.05rem] leading-8 text-[#12233f]/78">
                    {section.paragraphs.map((paragraph, index) => <Fragment key={index}>
                      <p><RichText content={paragraph} /></p>
                      {section.table?.afterParagraph === index && (
                        <div className="overflow-x-auto rounded-xl border border-[#12233f]/15">
                          <table className="w-full text-left text-sm leading-6">
                            <caption className="px-4 py-3 text-left font-semibold">{section.table.caption}</caption>
                            <thead className="bg-[#e8e5dc]"><tr>{section.table.headers.map((header) => <th key={header} scope="col" className="px-4 py-3">{header}</th>)}</tr></thead>
                            <tbody>{section.table.rows.map((row) => <tr key={row[0]} className="border-t border-[#12233f]/10">{row.map((cell, cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row" className="px-4 py-3 font-medium">{cell}</th> : <td key={cellIndex} className="px-4 py-3">{cell}</td>)}</tr>)}</tbody>
                          </table>
                        </div>
                      )}
                    </Fragment>)}
                  </div>
                  {section.bullets && (
                    <ul className="mt-6 grid list-disc gap-3 pl-5 text-[1.02rem] leading-7 text-[#12233f]/75 marker:text-[#82601f]">
                      {section.bullets.map((bullet, index) => <li key={index}><RichText content={bullet} /></li>)}
                    </ul>
                  )}
                  {section.numbered && (
                    <ol className="mt-6 grid list-decimal gap-4 pl-6 text-[1.02rem] leading-7 text-[#12233f]/75 marker:font-semibold marker:text-[#82601f]">
                      {section.numbered.map((item, index) => <li key={index}><RichText content={item} /></li>)}
                    </ol>
                  )}
                </section>
              ))}
            </div>

            {post.comparison && (
              <section className="mt-16" aria-labelledby="clinical-comparison-heading">
                <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#82601f]">Clinical decision-making</p>
                <h2 id="clinical-comparison-heading" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">{post.comparison.heading}</h2>
                <p className="mt-5 text-[1.05rem] leading-8 text-[#12233f]/78">{post.comparison.introduction}</p>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {post.comparison.columns.map((column, index) => (
                    <div key={column.title} className={`rounded-[1.75rem] border p-6 sm:p-8 ${index === 0 ? "border-[#153e35]/20 bg-[#153e35] text-white" : "border-[#12233f]/10 bg-white/65"}`}>
                      <h3 className="font-serif text-2xl">{column.title}</h3>
                      <ul className={`mt-5 grid list-disc gap-3 pl-5 text-sm leading-6 marker:text-[#b08d3b] ${index === 0 ? "text-white/80" : "text-[#12233f]/75"}`}>
                        {column.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-5 rounded-2xl border-l-4 border-[#b08d3b] bg-white/60 p-5 text-sm leading-6 text-[#12233f]/72">{post.comparison.disclaimer}</p>
              </section>
            )}

            <section className="mt-14 rounded-2xl bg-white/70 p-6" aria-labelledby="next-step-heading">
              <h2 id="next-step-heading" className="font-serif text-3xl">Your next step</h2>
              <p className="mt-4 leading-8 text-[#12233f]/78">{post.nextStep}</p>
              <Link href="/contact" className="mt-5 inline-block font-semibold underline decoration-[#b08d3b] underline-offset-4">Contact Relief Plus about an evaluation →</Link>
            </section>

            {post.reviewedBy && reviewed && post.reviewNote && (
              <section className="mt-16 rounded-[2rem] bg-[#12233f] p-7 text-white sm:p-9" aria-labelledby="clinical-review-heading">
                <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#d5b765]">Clinical review</p>
                <h2 id="clinical-review-heading" className="mt-3 font-serif text-3xl">Clinically reviewed by <Link href={post.reviewedBy.href} className="underline decoration-[#d5b765] underline-offset-4">{post.reviewedBy.name}</Link></h2>
                <p className="mt-3 text-sm font-semibold text-[#d5b765]">Reviewed <time dateTime={post.lastReviewed} title={reviewed.clock}>{reviewed.label}</time></p>
                <p className="mt-5 max-w-3xl leading-7 text-white/75">{post.reviewNote}</p>
                <Link href={post.reviewedBy.href} className="mt-6 inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 py-2 text-sm font-semibold hover:border-[#d5b765] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5b765]">Reviewer profile →</Link>
              </section>
            )}

            <section className="mt-16 border-t border-[#12233f]/10 pt-10" aria-labelledby="sources-heading">
              <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#82601f]">Selected evidence</p>
              <h2 id="sources-heading" className="mt-3 font-serif text-3xl">Sources and further reading</h2>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-[#12233f]/70">
                {post.sources.map((source) => (
                  <li key={source.href} id={source.id} className="scroll-mt-6">
                    <a href={source.href} target="_blank" rel="noreferrer" className="font-semibold text-[#12233f] underline decoration-[#b08d3b] underline-offset-4 hover:text-[#82601f]">{source.title}</a>
                    <span className="block">{source.organization}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm leading-6 text-[#12233f]/65">{post.disclaimer ?? defaultArticleDisclaimer}</p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-6" aria-label="Related Relief Plus resources">
            <div className="rounded-[2rem] bg-[#153e35] p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#d5b765]">Related care</p>
              <div className="mt-5 space-y-5">
                {post.related.map((item) => (
                  <Link key={item.href} href={item.href} className="block border-t border-white/15 pt-5 first:border-0 first:pt-0">
                    <span className="font-serif text-xl">{item.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-white/70">{item.description}</span>
                    <span className="mt-3 block text-sm font-semibold text-[#d5b765]">Learn more →</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-[#12233f]/10 bg-white/55 p-7">
              <h2 className="font-serif text-2xl">A question about your symptoms?</h2>
              <p className="mt-3 text-sm leading-6 text-[#12233f]/70">A conversation can help you understand whether an evaluation at Relief Plus is an appropriate next step.</p>
              <a href="tel:+13375654200" className="mt-6 inline-block rounded-full bg-[#12233f] px-5 py-3 text-sm font-semibold text-white">Call (337) 565-4200</a>
            </div>
          </aside>
        </div>
      </div>
      <RelatedReading path={post.path} />
    </PublicPage>
  );
}
