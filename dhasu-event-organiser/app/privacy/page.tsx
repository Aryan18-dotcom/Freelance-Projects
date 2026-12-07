import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { business } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Privacy Policy",
  "Learn how Dhasu Event Organiser handles contact and event enquiry information.",
  "/privacy"
);

export default function PrivacyPage() {
  return <>
    <Header />
    <main id="main-content" className="privacy-page"><div className="page-shell privacy-content">
      <span className="eyebrow"><span className="eyebrow-dot" /> YOUR PRIVACY</span>
      <h1>Privacy policy</h1>
      <p>Last updated: December 7, 2026</p>
      <p>Dhasu Event Organiser (“Dhasu”, “we” or “us”) respects your privacy. This notice explains what may happen to information you choose to share through this website and when contacting us.</p>
      <h2>Information you choose to share</h2>
      <p>The event quote builder prepares a message from the details you enter and opens WhatsApp. The website itself does not send that message to a Dhasu-operated server or store it in a website database. If you send the message, WhatsApp and Dhasu may process the information to respond to your enquiry and coordinate a requested event service.</p>
      <p>You may also choose to contact us by phone or email. Please avoid sending payment-card details, government identity numbers or other sensitive information through these channels.</p>
      <h2>Contact</h2>
      <p>We use enquiry details only as needed to respond, prepare a proposal, provide services you request, and meet applicable legal obligations. We retain messages for as long as reasonably needed for those purposes and apply appropriate safeguards.</p>
      <h2>Cookies and analytics</h2>
      <p>This website does not currently use advertising cookies or third-party analytics. The hosting provider may process standard technical logs to operate, secure and troubleshoot the website. If analytics or other tracking tools are added, this notice should be updated before they are enabled.</p>
      <h2>External services</h2>
      <p>Links to WhatsApp and other external services take you to services operated by third parties, which handle information under their own privacy notices. This website also uses temporary editorial photographs delivered through an image service; replace them with approved business photographs before launch.</p>
      <h2>Your choices</h2>
      <p>You can choose not to provide information through this site. To ask about information you have sent us, contact us using the details below. Applicable privacy rights depend on the law that applies to your request.</p>
      <h2>Contact details</h2>
      <p>{business.name}<br />{business.phoneDisplay}<br /><a href={`mailto:${business.email}`}>{business.email}</a></p>
      <p>This notice must be checked against the final hosting, analytics and business practices before launch. It is not a substitute for legal advice.</p>
    </div></main>
    <SiteFooter />
  </>;
}
