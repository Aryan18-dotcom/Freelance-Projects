import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { business } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Terms and Conditions",
  "Terms for using the Dhasu Event Organiser website and making an event enquiry.",
  "/terms"
);

export default function TermsPage() {
  return <>
    <Header />
    <main id="main-content" className="privacy-page">
      <article className="page-shell privacy-content">
        <span className="eyebrow"><span className="eyebrow-dot" /> THE IMPORTANT DETAILS</span>
        <h1>Terms and conditions</h1>
        <p>Last updated: December 7, 2026</p>
        <p>These terms apply to your use of the Dhasu Event Organiser website. By using this website, you agree to use it lawfully and for personal or business event enquiries.</p>
        <h2>Website information</h2>
        <p>We aim to keep service descriptions, indicative prices, availability and photographs useful and current, but they are provided for general information only. Prices and service options can change and depend on event date, venue, duration, guest count, equipment and selected artists. A website enquiry is not a confirmed booking or a final quote.</p>
        <h2>Event proposals and bookings</h2>
        <p>Event requirements, deliverables, fees, payment schedule, cancellation terms and other arrangements will be set out in a separate written proposal or booking confirmation. A booking is confirmed only when the parties have agreed to those terms in writing. If a signed proposal or booking confirmation conflicts with these website terms, the event-specific document will apply to that event.</p>
        <h2>Enquiries and external services</h2>
        <p>The quote builder prepares a message and opens WhatsApp; it does not submit a booking or guarantee a response time. WhatsApp, email providers and other linked services are operated by third parties and are subject to their own terms and policies.</p>
        <h2>Website content and photographs</h2>
        <p>Unless otherwise stated, website text, design and branding are presented for Dhasu Event Organiser. Do not copy or reuse them without permission. Some photographs are temporary editorial placeholders and may not depict Dhasu-produced events. They will be replaced with photographs approved for business use before launch.</p>
        <h2>Availability and liability</h2>
        <p>We do not guarantee uninterrupted or error-free access to this website. To the extent allowed by applicable law, Dhasu is not responsible for indirect loss arising solely from use of this informational website. Nothing in these terms limits a right or liability that cannot lawfully be limited. Event-specific responsibilities and remedies belong in the agreed booking documents.</p>
        <h2>Changes and contact</h2>
        <p>We may update these terms as the website or our services change. The latest version will appear on this page. For questions, contact {business.name} at <a href={`mailto:${business.email}`}>{business.email}</a> or {business.phoneDisplay}.</p>
        <p>These terms are a general website-use draft. Have them reviewed for the business’s actual booking, payment, cancellation and consumer-law requirements before launch.</p>
      </article>
    </main>
    <SiteFooter />
  </>;
}
