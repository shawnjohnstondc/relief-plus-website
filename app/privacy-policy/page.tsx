import LegalPageShell, { privacyContact } from "@/app/components/LegalPageShell";
import { createPageMetadata } from "@/lib/seo";

const path = "/privacy-policy" as const;
const title = "Website Privacy Policy";
const description = "This policy explains what happens when you browse our website, use Ask Relief Plus or follow a link to contact the clinic.";
export const metadata = createPageMetadata({ title, description, path });

export default function Page() {
  return (
    <LegalPageShell
      path={path} title={title} description={description}
      callLabel="Ask about privacy"
      sections={[
        {
          id: "search",
          title: "Who sees my search?",
          paragraphs: [
            "Ask Relief Plus downloads a list of published pages and looks for matches on your device. The search tool checks spelling locally. It doesn’t send your questions to the clinic, the website server or an outside AI service.",
            "While the search is open, your questions and results stay in the page’s memory. Select “Close and clear” to remove them. The website doesn’t save a search history in browser storage or a database.",
            "Leave out names, birth dates and personal medical details. Search results come from our public pages. Use the clinic phone number to contact our team or schedule care.",
          ],
        },
        {
          id: "contact",
          title: "Calls, email and appointments",
          paragraphs: [
            <>Call <a href="tel:+13375654200">(337) 565-4200</a> to schedule. A phone link opens your device’s calling feature. The website doesn’t receive your conversation. There’s no online booking form, contact form or patient portal on this site.</>,
            "An email link opens your email app. Ordinary email may be insecure. Call us for instructions before sharing medical records or other sensitive information. For a medical emergency, call 911.",
          ],
        },
        {
          id: "browsing",
          title: "Technical information and links",
          paragraphs: [
            "To deliver pages, diagnose problems and protect the site, our hosting and network providers may process your IP address, browser type, the pages you request, the time of your visit and security logs.",
            "Our website doesn’t use advertising pixels or set analytics or advertising cookies. When you follow a link to a map, a research article or another site, that provider’s privacy practices apply.",
          ],
        },
        {
          id: "records",
          title: "Medical records and privacy questions",
          paragraphs: [
            <>For information about your medical records, how the clinic uses health information and how to file a complaint, read our <a href="/hipaa-notice-of-privacy-practices">HIPAA Notice of Privacy Practices</a>.</>,
            <>We’ll post updates to this policy here. If you have questions, call <a href="tel:+13375654200">(337) 565-4200</a> and ask for the {privacyContact}, or write to Relief Plus Clinic LLC, Attn. {privacyContact}, 112 Arabian Dr., Lafayette, LA 70507.</>,
          ],
        },
      ]}
    />
  );
}
