'use client';

import { useId, useRef, useState } from 'react';
import { needsEmergencyNotice } from '@/lib/site-answers/safety';

type Entry = { id: string; title: string; terms: string };
const normalize = (text: string) => text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// Reuse the published headings and synonyms without sending a second copy of the library.
function topics(main: HTMLElement) {
  return Array.from(main.querySelectorAll<HTMLElement>('[data-find-entry]')).flatMap(heading => {
    const id = heading.closest('[id]')?.id;
    const title = heading.textContent?.trim();
    if (!id || !title) return [];
    const terms = normalize([title, heading.dataset.findEntry, heading.dataset.answerQuestions].join(' '));
    return [{ id, title, terms }];
  });
}

export default function FindOnPage({ label, example }: { label: string; example: string }) {
  const id = useId();
  const entries = useRef<Entry[] | null>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const [emergency, setEmergency] = useState(false);
  const [matches, setMatches] = useState<Entry[] | null>(null);

  function find(input: HTMLInputElement) {
    const query = normalize(input.value);
    const main = input.closest('main');
    const warning = needsEmergencyNotice(input.value);
    setEmergency(warning);
    if (warning || !query || !main) return setMatches(null);
    entries.current ??= topics(main);
    const words = query.split(' ');
    const results = entries.current.filter(entry => words.every(word => entry.terms.includes(word)));
    setMatches(results.sort((a, b) => Number(b.terms.includes(query)) - Number(a.terms.includes(query))));
  }

  return <search aria-label={label} className="mt-7 max-w-2xl">
    <label htmlFor={id} className="block font-semibold">{label}</label>
    <input id={id} type="search" autoComplete="off" autoCorrect="off" spellCheck={false} maxLength={96}
      placeholder={example} aria-describedby={id + '-hint'}
      className="mt-2 min-h-12 w-full rounded-xl border border-[#12233f]/50 bg-white px-4 text-base placeholder:text-[#556073] focus-visible:outline-2 focus-visible:outline-offset-2"
      onChange={event => find(event.currentTarget)}
      onKeyDown={event => {
        if (event.key === 'Enter' && !event.nativeEvent.isComposing) firstLink.current?.click();
      }} />
    <div id={id + '-hint'} className="mt-2 text-sm leading-5 text-[#12233f]/80">Search this page only. Leave out personal details. For emergencies, call 911.</div>
    {emergency && <div role="alert" className="mt-3 rounded-lg bg-white p-4 font-semibold text-[#812619]">
      If this is happening now or just happened, <a className="underline" href="tel:911">call 911 immediately</a>. Do not wait for a clinic callback.
    </div>}
    <div role="status" aria-atomic="true" className="mt-2 text-sm font-semibold">
      {matches && (matches.length === 0 ? 'No matches. Try another word or browse below.'
        : matches.length > 6 ? `Showing 6 of ${matches.length} matches. Type more to narrow the list.`
        : matches.length === 1 ? '1 match' : `${matches.length} matches`)}
    </div>
    {matches && matches.length > 0 && <ul className="mt-2 divide-y divide-[#12233f]/15 rounded-xl border border-[#12233f]/15 bg-white px-4">
      {matches.slice(0, 6).map((entry, index) => <li key={entry.id}>
        <a href={'#' + entry.id} ref={index === 0 ? firstLink : undefined}
          className="flex min-h-11 items-center py-2 leading-6 text-[#6b4e17] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
          {entry.title}
        </a>
      </li>)}
    </ul>}
  </search>;
}
