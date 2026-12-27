import Link from "next/link";

type BreadcrumbsProps = {
  currentPage: string;
  parent?: { href: string; name: string };
};

export default function Breadcrumbs({ currentPage, parent }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[#12233f]/70">
      <ol className={`flex flex-wrap items-center gap-2${parent ? " max-[375px]:gap-1 max-[375px]:text-xs" : ""}`}>
        <li>
          <Link href="/" className="transition hover:text-[#82601f]">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        {parent && (
          <>
            <li><Link href={parent.href} className="underline underline-offset-4 hover:text-[#82601f]">{parent.name}</Link></li>
            <li aria-hidden="true">/</li>
          </>
        )}
        <li aria-current="page" className="text-[#12233f]/75">
          {currentPage}
        </li>
      </ol>
    </nav>
  );
}
