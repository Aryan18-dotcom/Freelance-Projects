import Header from "@/components/Header";
import QuoteBuilder from "@/components/QuoteBuilder";
import SiteFooter from "@/components/SiteFooter";
import { business } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Contact and Event Enquiries",
  "Contact Dhasu Event Organiser in Bhandup West, Mumbai, for wedding, DJ, sound, lighting and event production enquiries.",
  "/contact"
);

export default function ContactPage() {
  return <>
    <Header />
    <main id="main-content" className="contact-page section-pad">
      <div className="page-shell contact-layout">
        <section className="contact-intro">
          <span className="eyebrow"><span className="eyebrow-dot" /> LET’S MAKE A PLAN</span>
          <h1>Tell us what<br />you’re <em>celebrating.</em></h1>
          <p>Share a few event details and we’ll help you plan the sound, setup and flow. Your enquiry opens in WhatsApp, so you can review it before sending.</p>
          <div className="contact-details">
            <a href={`tel:${business.phoneDisplay.replace(/[^\d+]/g, "")}`}><strong>Call us</strong><span>{business.phoneDisplay}</span></a>
            <a href={`mailto:${business.email}`}><strong>Email</strong><span>{business.email}</span></a>
            <div><strong>Based in</strong><span>{business.office}</span></div>
            <div><strong>Availability</strong><span>{business.hours}</span></div>
          </div>
        </section>
        <QuoteBuilder />
      </div>
    </main>
    <SiteFooter />
  </>;
}
