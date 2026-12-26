import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import styles from "./LegalPageShell.module.css";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: ReactNode[];
  items?: ReactNode[];
};

type LegalPageProps = {
  path: string;
  title: string;
  description: string;
  notice?: string;
  callLabel: string;
  sections: LegalSection[];
};

// Clinic adoption date, independent of subsequent site builds.
const effectiveDate = "December 25, 2026";
export const privacyContact = "Privacy Officer";

export default function LegalPageShell({ path, title, description, notice, callLabel, sections }: LegalPageProps) {
  return (
    <main className={styles.page}>
      <SiteHeader currentPath={path} />
      <article className={styles.document}>
        <Breadcrumbs currentPage={title} />
        <div className={styles.meta}>
          <span>Relief Plus Clinic LLC</span>
          <span>Effective {effectiveDate}</span>
        </div>
        <h1>{title}</h1>
        {notice && <p className={styles.notice}>{notice}</p>}
        <p className={styles.lead}>{description}</p>
        <a className={styles.phone} href="tel:+13375654200">
          <span>{callLabel}</span> <span>(337) 565-4200</span>
        </a>
        <div className={styles.body}>
          <nav aria-label="On this page" className={styles.contents}>
            <strong>On this page</strong>
            {sections.map(({ id, title }) => <a href={"#" + id} key={id}>{title}</a>)}
          </nav>
          <div>
            {sections.map(({ id, title, paragraphs, items }) => (
              <section key={id}>
                <h2 id={id} tabIndex={-1}>{title}</h2>
                {paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                {items && <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>}
              </section>
            ))}
          </div>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
