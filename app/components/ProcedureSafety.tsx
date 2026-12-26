import {
  emergencySigns,
  emergencySource,
  medicationAdvice,
  urgentSigns,
  type ProcedureSafetyGuide,
} from "@/lib/procedure-safety";

export default function ProcedureSafety({ safety }: { safety: ProcedureSafetyGuide }) {
  return (
    <section aria-labelledby="injection-safety" className="border-b border-[#12233f]/10 bg-[#f0ede4] px-6 py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="injection-safety" tabIndex={-1} className="scroll-mt-5 font-serif text-3xl tracking-tight sm:text-4xl">
          {safety.title}
        </h2>
        <div className="mt-7 grid gap-7 leading-7 text-[#20314b] lg:grid-cols-2 lg:gap-10">
          <div className="space-y-4 rounded-2xl border border-[#7d3b2c]/20 bg-white/80 p-5 sm:p-6">
            <p>
              <a className="font-bold text-[#842e22] underline underline-offset-4" href="tel:911">Call 911 now</a>{" "}
              {emergencySigns}{safety.emergencyNote && " " + safety.emergencyNote}
            </p>
            {safety.jointWarning && <p><strong>Go to the ER now</strong> {safety.jointWarning}</p>}
            <p>
              <strong>Get medical care today</strong> {urgentSigns}
              {" "}Don’t wait for a callback.
            </p>
          </div>
          <div className="space-y-4 lg:py-4">
            <p><strong>Before the injection,</strong> {medicationAdvice} {safety.before}</p>
            <p><strong>After the injection,</strong> {safety.after}</p>
          </div>
        </div>
        <p className="mt-6 leading-7">
          For routine questions, call Relief Plus at{" "}
          <a href="tel:+13375654200" className="whitespace-nowrap font-semibold underline decoration-[#93712d] underline-offset-4">(337) 565-4200</a>.
        </p>
        <nav aria-label="Injection safety sources" className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-[#12233f]/15 pt-4 text-sm">
          <span className="font-semibold">Safety sources</span>
          {[...safety.sources, emergencySource].map(({ href, label }) => (
            <a key={href} href={href} className="py-2 underline decoration-[#93712d] underline-offset-4 hover:text-[#674914]">{label}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}
