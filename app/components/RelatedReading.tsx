import Link from "next/link";
import { relatedReading } from "@/lib/article-connections";

export default function RelatedReading({ path }: { path: string }) {
  const links = relatedReading(path);
  if (!links.length) return null;

  return (
    <nav aria-labelledby="related-reading-heading" className="border-t border-[#12233f]/10 bg-[#f7f5ef] px-6 py-12 text-[#12233f] lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="related-reading-heading" className="font-serif text-3xl tracking-tight sm:text-4xl">Related reading</h2>
        <ul className={`mt-7 grid gap-4 ${links.length === 3 ? "lg:grid-cols-3" : links.length === 2 ? "md:grid-cols-2" : "max-w-3xl"}`}>
          {links.map(({ href, title, readTime }) => (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                prefetch={false}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-[#12233f]/15 bg-white/65 p-5 transition-colors hover:border-[#967332] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82601f] sm:p-6"
              >
                <span className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[.15em] text-[#79581c]">
                  {readTime ?? "Clinic care"}
                  <span aria-hidden="true" className="text-xl leading-none">→</span>
                </span>
                <span className="break-words font-serif text-xl leading-snug group-hover:underline group-hover:decoration-[#b08d3b] group-hover:underline-offset-4">{title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
