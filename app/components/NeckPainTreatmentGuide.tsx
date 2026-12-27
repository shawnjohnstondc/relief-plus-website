import Link from "next/link";

const guideHeading = "neck-pain-treatment-options";
const options = [
  {
    title: "Adjustments or gentle mobilization",
    text: "If joint stiffness is making it hard to turn your head, hands-on care may help alongside exercise. An adjustment isn’t automatic; we’ll discuss what fits the exam and what you’re comfortable with.",
  },
  {
    title: "Physical therapy and exercise",
    text: "If turning, reaching, driving, or desk work keeps bringing symptoms back, we may work on neck and shoulder movement, strength, and endurance so those activities get easier.",
  },
  {
    title: "Dry needling or Class IV laser",
    href: "/class-iv-laser-therapy-lafayette",
    label: "What happens during laser therapy",
    text: "These may be discussed as supporting options when muscle-related symptoms make it hard to move comfortably. They don’t replace exercise or treat a disc or irritated nerve directly.",
  },
  {
    title: "Cervical traction",
    text: "For some people with persistent neck pain that travels into an arm, supervised traction may be considered alongside exercise and other care. It’s not the default for a stiff or sore neck.",
  },
  {
    title: "Shockwave therapy",
    href: "/shockwave-therapy-lafayette",
    label: "How shockwave therapy works",
    text: "Shockwave has been studied for some types of upper-trap muscle pain. The evidence is limited, and we don’t present it as treatment for a pinched nerve or neck disc problem.",
  },
  {
    title: "MRI or a referral",
    text: "If the exam suggests that imaging or a medical review would change the next step, we’ll explain why. New or worsening weakness, trouble walking or balancing, or new loss of hand coordination should be assessed promptly.",
  },
];

export default function NeckPainTreatmentGuide() {
  return (
    <section aria-labelledby={guideHeading} className="border-y border-[#12233f]/10 bg-white/55 px-6 py-12 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 id={guideHeading} className="scroll-mt-28 font-serif text-3xl tracking-tight sm:text-4xl">How do we decide what to try for your neck pain?</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#12233f]/80">You don’t have to pick a treatment before you call. We’ll ask what’s hard to do, see how your neck moves, and check for signs that an arm symptom may involve a nerve. Then we’ll explain what we’d start with and why.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {options.map(({ title, text, href, label }) => (
            <div key={title} className="rounded-2xl border border-[#12233f]/10 bg-white p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#12233f]/80">{text}</p>
              {href && (
                <Link href={href} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
                  {label}
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-3xl leading-7 text-[#12233f]/80">We’ll pick something you want to get back to, like checking your blind spot, and use it to judge whether the plan is helping.</p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link className="underline underline-offset-4" href="/blog/when-to-get-mri-neck-pain">When does neck pain need an MRI?</Link>
          <Link className="underline underline-offset-4" href="/blog/cervical-collar-herniated-disc">When might a neck collar help?</Link>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <a className="inline-flex min-h-11 items-center rounded-full bg-[#12233f] px-5 text-white" href="tel:+13375654200">Call 337-565-4200 to schedule</a>
          <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/new-patients">What to expect at your first visit</Link>
        </div>
        <p className="mt-4 text-xs leading-6 text-[#12233f]/75">Clinical references: <a className="underline" href="https://www.orthopt.org/uploads/content_files/files/Neck%20Pain%20CPG%20-%20Revision%202017.pdf">Neck pain guideline</a> · <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/30883334/">Upper-trap shockwave trial</a></p>
      </div>
    </section>
  );
}
