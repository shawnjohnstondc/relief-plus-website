"use client";

import { directions } from "@/lib/clinic-maps";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { displayAnswers, type AnswerIndex } from "@/lib/site-answers/search";
import { needsEmergencyNotice } from "@/lib/site-answers/safety";
import { correctSearchSpelling } from "@/lib/site-answers/spelling";
import { neckImagingAskAnswers } from "@/lib/neck-imaging-answers";
import { sciaticaTreatmentQuestion, sciaticaTreatmentSource } from "@/lib/sciatica-treatment-answer";
import { approvedConditionTreatments, approvedTreatmentHref } from "@/lib/approved-condition-treatment-answers";
import "./site-answers.css";

type ChatAnswer = { bullets: string[]; sources: { title: string; path: string }[] };
const commonQuestions = [
  ["Office hours", "What are your office hours?"],
  ["Directions", "Where are you located?"],
  ["Appointments", "How do I make an appointment?"],
  ["Visit costs", "What is the first visit cost?"],
];

// Only link published contact and emergency call instructions, never the patient's query.
function AnswerText({ text }: { text: string }) {
  return text.split(/(Call 911 now|(?:337-|\(337\) )565-4200|112 Arabian Dr\.,? Lafayette, LA 70507)/).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part === "Call 911 now") return <a key={i} href="tel:911">{part}</a>;
    if (part.startsWith("112")) return <a key={i} href={directions} rel="noreferrer">{part}</a>;
    return <a key={i} href="tel:+13375654200">{part}</a>;
  });
}

function unverifiedAnswer(question: string) {
  if (/\b(?:insurance|medicaid|coverage|carrier|network|health plan|aetna|cigna|humana|tricare)\b/i.test(question)) {
    return "I can’t verify your plan here. Call 337-565-4200 with your insurance card handy to check your coverage and expected cost.";
  }
  return "I couldn’t verify that on our website. Call 337-565-4200 for help, or try one of these questions.";
}

type Turn = { question: string; correction?: string; emergency?: boolean; answer?: ChatAnswer; error?: string };
function Arrow() {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export default function SiteAnswers() {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const pending = useRef<AbortController | null>(null);
  const index = useRef<AnswerIndex | null>(null);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Some keyboards shrink only the visual viewport. Follow its bottom edge
    // for normal typing, leaving pinch zoom and browser panning alone.
    const viewport = window.visualViewport;
    const container = root.current;
    if (!viewport || !container) return;
    const update = () => {
      const inset = viewport.scale === 1
        ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
        : 0;
      container.style.setProperty("--keyboard-inset", `${Math.round(inset)}px`);
      container.style.setProperty("--answer-height", inset > 0 ? `${Math.floor(viewport.height)}px` : "100dvh");
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, [pathname]);

  if (pathname?.startsWith("/time-card")) return null;

  function resetSearch() {
    pending.current?.abort();
    pending.current = null;
    setBusy(false);
    setQuestion("");
    setTurns([]);
  }

  function scrollToLatest() {
    requestAnimationFrame(() => content.current?.lastElementChild?.scrollIntoView({ block: "start", behavior: "instant" }));
  }

  async function ask(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    const corrected = correctSearchSpelling(trimmed);
    const emergency = needsEmergencyNotice(trimmed) || needsEmergencyNotice(corrected);
    if (pending.current && !emergency) return;
    // Keep the answer readable on phones without reopening the soft keyboard.
    const touch = window.matchMedia?.("(pointer: coarse)").matches;
    if (touch) input.current?.blur();
    if (!dialog.current?.open) dialog.current?.showModal();
    if (emergency) {
      // Never wait for an index download, including one from an earlier search.
      resetSearch();
      setTurns([{ question: trimmed, emergency: true }]);
      input.current?.blur();
      scrollToLatest();
      return;
    }
    const request = new AbortController();
    pending.current = request;
    const timeout = window.setTimeout(() => request.abort(), 15000);
    setQuestion("");
    setTurns(current => [...current.slice(-7), { question: trimmed, correction: corrected !== trimmed ? corrected : undefined }]);
    setBusy(true);
    scrollToLatest();
    try {
      if (!index.current) {
        const response = await fetch("/site-answers.json", { cache: "no-cache", signal: request.signal });
        if (!response.ok) throw new Error("Unable to load website information. Please try again.");
        const data: AnswerIndex = await response.json();
        if (data.version !== 1 || !Array.isArray(data.chunks)) throw new Error("Unable to load website information.");
        if (pending.current !== request) return;
        index.current = data;
      }
      const matches = displayAnswers(index.current, trimmed);
      const walkingAnswerIndex = matches[0]?.path.match(/^\/faq-lafayette\/patient-questions#walking-leg-pain-([12])$/)?.[1];
      const walkingAnswers: Record<string, string> = {
        "1": "Leaning forward can ease some spine-related leg symptoms, but it doesn’t diagnose stenosis. Read our walking-related leg pain guide or call Relief Plus at 337-565-4200 for help choosing a next step.",
        "2": "No new MRI is required just to call Relief Plus. Call 337-565-4200, tell us what limits your walking and mention any imaging you already have. Don’t put private records in Ask Anything.",
      };
      const answer = matches.map(p => p.text).join("\n\n").replace(/^No\. (?=Relief Plus is closed on )/, "");
      const data: ChatAnswer = {
        bullets: walkingAnswerIndex ? [walkingAnswers[walkingAnswerIndex]] : answer ? answer.split(/\n\n/).filter(Boolean) : [unverifiedAnswer(corrected)],
        sources: matches.map(p => {
          if (walkingAnswerIndex) return { title: "Why legs can hurt on walks", path: "/blog/leg-pain-walking-spinal-stenosis" };
          if (/^\/faq-lafayette\/patient-questions(?:#|$)/.test(p.path)) {
            const neckAnswer = neckImagingAskAnswers.find(({ question }) => question === p.heading);
            if (neckAnswer) return { title: neckAnswer.actionLabel, path: neckAnswer.href };
            if (p.heading === sciaticaTreatmentQuestion) return { title: "Sciatica care at Relief Plus", path: sciaticaTreatmentSource };
            const treatment = Object.values(approvedConditionTreatments).find(item => item.question === p.heading);
            if (treatment) return { title: `${treatment.title} care at Relief Plus`, path: approvedTreatmentHref(treatment) };
            return { title: p.heading, path: p.path };
          }
          return { title: p.title, path: p.path };
        }),
      };
      setTurns(current => current.map((turn, i) => i === current.length - 1 ? { ...turn, answer: data } : turn));
    } catch (error) {
      if (pending.current !== request) return;
      const message = request.signal.aborted ? "That took too long. Please try again." : error instanceof Error ? error.message : "Website information is temporarily unavailable. Please try again.";
      setTurns(current => current.map((turn, i) => i === current.length - 1 ? { ...turn, error: message } : turn));
      setQuestion(current => current || trimmed);
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === request) {
        pending.current = null;
        setBusy(false);
        if (!touch) input.current?.focus({ preventScroll: true });
      }
    }
  }

  function submit(event: FormEvent) { event.preventDefault(); void ask(question); }

  const hasQuestion = question.trim().length > 0;
  const corrected = correctSearchSpelling(question);
  const emergency = needsEmergencyNotice(question) || needsEmergencyNotice(corrected);
  const canSubmit = hasQuestion && (!busy || emergency);
  const emergencyReminder = <strong>Emergency? Call 911.</strong>;
  // Use local suggestions in place of browser spellcheck on patient questions.
  const suggestion = corrected !== question && !emergency && corrected.length <= 600 && (
    <button type="button" className="site-answers-suggestion" onClick={() => {
      setQuestion(corrected);
      (dialog.current?.open ? input : dock).current?.focus({ preventScroll: true });
    }}>
      Did you mean <strong>“{corrected.trim()}”</strong>{corrected.trimEnd().endsWith("?") ? "" : "?"}
    </button>
  );

  return <div ref={root} className="site-answers">
    <div className="site-answers-space" aria-hidden="true" />
    <div className="site-answers-launcher" role="search" aria-label="Ask Relief Plus">
      {turns.length === 0 && suggestion}
      <div id="search-guidance" className="site-answers-guidance" aria-live="polite" aria-atomic="true">
        {hasQuestion && turns.length === 0 && <>{emergencyReminder} Leave out personal details.</>}
      </div>
      <form className="site-answers-form" onSubmit={submit}>
        <label htmlFor="site-answers-dock" className="sr-only">Ask Relief Plus</label>
        <input ref={dock} id="site-answers-dock" aria-describedby="search-guidance" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Search Relief Plus…" maxLength={600} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
        <button type="submit" disabled={!canSubmit} className="site-answers-send" aria-label="Send question"><Arrow /></button>
      </form>
    </div>
    <dialog ref={dialog} onClose={resetSearch} id="site-answers-dialog" className="site-answers-dialog" aria-labelledby="site-answers-title" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="site-answers-panel">
        <header className="site-answers-header">
          <h2 id="site-answers-title">Relief <span>+</span></h2>
          <button className="site-answers-close" type="button" aria-label="Close and clear search" onClick={() => dialog.current?.close()}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
        </header>
        <div ref={content} className="site-answers-content" role="log" aria-label="Questions and answers" tabIndex={0} aria-live="polite" aria-busy={busy}>
          {turns.map((turn, i) => <article className="site-answers-turn" key={i}>
            {turn.emergency ? (
              <div role="alert" className="site-answers-alert">
                <h3>If this is happening now or just happened, <a href="tel:911">call 911 immediately</a>.</h3>
                <p>Do not wait for a clinic callback. This search cannot assess an emergency.</p>
              </div>
            ) : <h3 className="site-answers-question">{turn.question}</h3>}
            {turn.emergency ? null : turn.answer ? <>
              {turn.correction && <p className="site-answers-correction">Searched for “{turn.correction}”</p>}
              <ul className="site-answers-bullets">{turn.answer.bullets.map((bullet, j) => <li key={j}><AnswerText text={bullet} /></li>)}</ul>
              {!turn.answer.sources.length && i === turns.length - 1 && !hasQuestion && <div className="site-answers-quick">
                {commonQuestions.map(([label, prompt]) => <button type="button" key={label} onClick={() => void ask(prompt)}>{label}</button>)}
              </div>}
              {turn.answer.sources.length > 0 && <details className="site-answers-sources"><summary>Sources</summary><ul>{turn.answer.sources.map(source => <li key={source.path}><a href={source.path} onClick={() => dialog.current?.close()}>{source.title}</a></li>)}</ul></details>}
            </> : turn.error ? <p className="site-answers-error" role="alert">{turn.error}</p> : <p className="site-answers-loading">Reading our website…</p>}
          </article>)}
        </div>
        <footer className="site-answers-footer">
          {turns.length > 0 && suggestion}
          <form onSubmit={submit} className="site-answers-form">
            <label htmlFor="site-answers-question" className="sr-only">Your question about Relief Plus</label>
            <input ref={input} id="site-answers-question" aria-describedby="dialog-guidance" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Search Relief Plus…" maxLength={600} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
            <button type="submit" disabled={!canSubmit} className="site-answers-send" aria-label="Send question"><Arrow /></button>
          </form>
          <p id="dialog-guidance">
            <span aria-live="polite" aria-atomic="true">
              {hasQuestion && turns.length > 0 && <>{emergencyReminder} No personal medical details. </>}
            </span><a href="/privacy-policy" onClick={() => dialog.current?.close()}>Privacy</a>
          </p>
          <p className="site-answers-links"><button type="button" onClick={() => dialog.current?.close()}>Close and clear</button><a href="/new-patients" onClick={() => dialog.current?.close()}>What to expect at your first visit</a></p>
        </footer>
      </div>
    </dialog>
  </div>;
}
