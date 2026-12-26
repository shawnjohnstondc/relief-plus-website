import LegalPageShell from "@/app/components/LegalPageShell";
import { createPageMetadata } from "@/lib/seo";

const path = "/good-faith-estimate" as const;
const title = "Good Faith Estimate";
const description = "If you don’t have health insurance or choose to pay for care without using it, you have the right to a written estimate of your expected charges for non-emergency care.";
export const metadata = createPageMetadata({ title, description, path });

export default function Page() {
  return (
    <LegalPageShell
      path={path} title={title} description={description}
      callLabel="Request an estimate"
      sections={[
        {
          id: "request",
          title: "How to get an estimate",
          paragraphs: [
            "Call Relief Plus and tell us which visit or service you’re considering. Ask for a Good Faith Estimate. You can do this before you decide to make an appointment.",
            "You can get your estimate on paper or electronically. Save a copy or a photo so you can compare it with your bill.",
          ],
        },
        {
          id: "timing",
          title: "When to expect it",
          items: [
            <><strong>Before booking,</strong> you should get the estimate within 3 business days after you ask.</>,
            <><strong>If you book 3–9 business days ahead,</strong> you should get the estimate within 1 business day after scheduling.</>,
            <><strong>If you book 10 or more business days ahead,</strong> you should get the estimate within 3 business days after scheduling.</>,
            <><strong>If you book fewer than 3 business days ahead,</strong> federal rules don’t require an estimate based on that booking. You can still call to ask about costs.</>,
          ],
        },
        {
          id: "charges",
          title: "What the estimate covers",
          paragraphs: [
            "Look for an itemized list and total for the care you expect to receive. Related charges may include tests, equipment, prescriptions or facility fees. If more than one provider or facility will be involved, ask each for its own estimate.",
            "Your final charges may change if you need care that wasn’t expected. If the plan changes, ask for an updated estimate.",
          ],
        },
        {
          id: "dispute",
          title: "If your bill is higher",
          paragraphs: [
            <>Compare each provider’s or facility’s bill with its own estimate. If one bills you <strong>at least $400 more</strong> than its estimate, you may qualify for the federal patient-provider dispute process.</>,
            <>Start a dispute <strong>within 120 calendar days of the date on the initial bill</strong>. Keep your estimate and the bill. You may call us at <a href="tel:+13375654200">(337) 565-4200</a> to ask about a charge or request a correction. Keep the filing deadline in mind while we review your question.</>,
            <>Visit the Centers for Medicare &amp; Medicaid Services (CMS) to <a href="https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/dispute-bill">check eligibility and start a dispute</a> or <a href="https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/guides-resources/what-good-faith-estimate">learn more about estimates</a>. For help, call the No Surprises Help Desk at <a href="tel:+18009853059">1-800-985-3059</a>.</>,
          ],
        },
      ]}
    />
  );
}
