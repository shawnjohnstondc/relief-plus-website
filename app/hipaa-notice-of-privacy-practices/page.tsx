import LegalPageShell, { privacyContact } from "@/app/components/LegalPageShell";
import { createPageMetadata } from "@/lib/seo";

const path = "/hipaa-notice-of-privacy-practices" as const;
const title = "HIPAA Notice of Privacy Practices";
const description = "This notice applies to Relief Plus Clinic LLC. Call us to discuss your privacy rights, ask for records or raise a concern.";
export const metadata = createPageMetadata({ title, description, path });

export default function Page() {
  return (
    <LegalPageShell
      path={path} title={title} description={description}
      notice="THIS NOTICE DESCRIBES HOW MEDICAL INFORMATION ABOUT YOU MAY BE USED AND DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS INFORMATION. PLEASE REVIEW IT CAREFULLY."
      callLabel={"Ask for the " + privacyContact}
      sections={[
        {
          id: "requests",
          title: "How to make a request",
          paragraphs: [
            <>Call <a href="tel:+13375654200">(337) 565-4200</a> and ask for the {privacyContact}. To get a copy of your records, include your preferred format in a written request. Bring it to the front desk or mail it to Relief Plus Clinic LLC, Attn. {privacyContact}, 112 Arabian Dr., Lafayette, LA 70507. Ask us for help with any of the steps below.</>,
            "A legal guardian or someone with authority to make health care decisions for you can act for you within that authority. We’ll check the person’s authority before acting on a request.",
          ],
        },
        {
          id: "records",
          title: "Your records and rights",
          items: [
            <><strong>See or get a copy of your records.</strong> Ask in writing to inspect or receive medical, billing and other records used to make decisions about you. Tell us if you prefer paper or an electronic copy. If we can’t provide the requested format, we’ll work with you on another readable format. A reasonable, cost-based fee may apply where allowed. Ask about free or reduced-cost copies. If we deny access, we’ll explain why in writing and how to request a review when available.</>,
            <><strong>Correct a record.</strong> Tell us in writing what is wrong or missing and why. If we deny your request, we’ll explain why in writing. You can submit a statement of disagreement to be kept with the record and included or summarized with future disclosures of the disputed information.</>,
            <><strong>Find out who received your information.</strong> Ask for a list of certain disclosures made during the previous six years. Exceptions include most sharing for treatment, payment or clinic operations, sharing with you or with your permission, and certain notifications to family. The first list in any 12 months is free. We’ll tell you about any reasonable fee for another list before you decide to proceed.</>,
            <><strong>Get a copy of this notice.</strong> Ask us for an electronic copy or request a paper copy at any time, even if you previously agreed to receive it electronically.</>,
          ],
        },
        {
          id: "choices",
          title: "Your privacy choices",
          items: [
            <><strong>Choose how we reach you.</strong> Write to us with a specific phone number, address or other way to contact you privately. We’ll honor reasonable requests.</>,
            <><strong>Ask us to limit sharing.</strong> You may request in writing that we limit uses or disclosures for treatment, payment, operations or people involved in your care. We don’t have to agree to every request.</>,
            <><strong>When you pay in full out of pocket,</strong> you can ask us to withhold information about that item or service from your health plan for payment or health care operations. We must honor the request if the information relates only to the fully paid item or service, unless the law requires disclosure. Please tell us before we bill your plan.</>,
            <><strong>Family and friends.</strong> Tell us who may help with care or payment. We may share relevant details or notify someone about your location or condition if you agree or have a chance to object and don’t. If you can’t decide, we may use professional judgment to act in your best interest. After death we may share relevant information with those who were involved, consistent with your known wishes and the law.</>,
          ],
        },
        {
          id: "care",
          title: "How we use information",
          paragraphs: [
            "We create and keep a medical record of your care and may receive information from other providers. The law allows the following uses and disclosures without a separate written authorization.",
          ],
          items: [
            <><strong>Treatment.</strong> We may send exam findings to another clinician, pharmacist or lab involved in your care. We can discuss treatment options, coordinate care and tell you about related services.</>,
            <><strong>Payment.</strong> We may send your plan the diagnosis and service codes needed to review or pay a claim. We can also help other providers obtain payment for your care.</>,
            <><strong>Clinic operations.</strong> We may review charts to improve care, check qualifications, conduct audits or manage the practice. Contractors who handle protected information for us must agree in writing to safeguard it.</>,
            <><strong>Appointments and visits.</strong> We may call or leave an appropriate reminder, ask you to sign in or call your name in the waiting room.</>,
            <><strong>Change of ownership.</strong> If the clinic is sold or merged, records may transfer to the new owner as permitted by law. You can request copies for another provider.</>,
          ],
        },
        {
          id: "other-disclosures",
          title: "Other permitted sharing",
          paragraphs: [
            "We share information when required by law and may share it in the situations below only when the legal requirements are met. We follow stricter privacy protections when applicable, including Louisiana rules for certain sensitive records.",
          ],
          items: [
            <><strong>Public health and safety.</strong> We may report disease, injuries, suspected abuse or neglect, medication reactions or product issues. We may notify people of exposure risks or help prevent a serious and imminent threat.</>,
            <><strong>Oversight and legal matters.</strong> We may respond to health oversight audits, licensing reviews, investigations, court orders, lawful requests from law enforcement or subpoenas that meet applicable safeguards.</>,
            <><strong>Benefits and public duties.</strong> We may share information for workers’ compensation and certain military, national security or correctional functions. With the required agreement, we can give a school legally required proof of immunization.</>,
            <><strong>After death.</strong> We may assist coroners, medical examiners or funeral directors and help organizations arrange organ or tissue donation.</>,
          ],
        },
        {
          id: "permission",
          title: "When we need permission",
          paragraphs: [
            "Most uses and disclosures of psychotherapy notes, most marketing and the sale of protected health information require your written authorization. We won’t sell your information without your written authorization describing the compensation. When required, marketing authorizations will also disclose payment to us.",
            "Other uses and disclosures outside this notice require your written authorization. You can withdraw it at any time by writing to us. This won’t undo actions we already took in reliance on it. A recipient may share information again, and HIPAA may no longer protect it.",
            "You may opt out of any fundraising communications at any time by contacting us. Your choice won’t affect your care or payment.",
          ],
        },
        {
          id: "part-2",
          title: "Special protections for substance use records",
          paragraphs: [
            "If we receive substance use disorder treatment records protected by 42 CFR Part 2, those records and testimony about their contents cannot be used or shared against you in a civil, criminal, administrative or legislative investigation or proceeding without special permission.",
            "That requires your separate written consent for that use or a qualifying Part 2 court order. The court process must give you or the record holder notice and an opportunity to be heard. The order must be accompanied by a subpoena or other legal authority compelling disclosure.",
            "Before using any Part 2 records for our fundraising, we would give you clear advance notice and an opportunity to decline all fundraising communications.",
          ],
        },
        {
          id: "duties",
          title: "Our responsibilities",
          paragraphs: [
            "The law requires us to safeguard your protected health information, give you this notice of our duties and privacy practices, and follow the notice in effect. We’ll notify you as required by law if a breach affects your unsecured protected health information.",
            "We may revise our privacy practices and this notice. Changes may apply to all the information we maintain, including records we already have. We’ll post the current notice here and in our reception area. You can ask for a copy at any visit or by phone.",
          ],
        },
        {
          id: "complaints",
          title: "How to file a complaint",
          paragraphs: [
            <>If you believe your privacy rights were violated, call <a href="tel:+13375654200">(337) 565-4200</a> or write to the {privacyContact} at Relief Plus Clinic LLC, 112 Arabian Dr., Lafayette, LA 70507. <strong>We won’t retaliate against you for filing a complaint.</strong></>,
            <>You may also <a href="https://www.hhs.gov/hipaa/filing-a-complaint/index.html">file directly with the U.S. Department of Health and Human Services Office for Civil Rights</a> without contacting us first. Complaints generally must be filed in writing within 180 days of learning about the issue. Extensions may be available for good cause. For help, call <a href="tel:+18776966775">1-877-696-6775</a>.</>,
          ],
        },
      ]}
    />
  );
}
