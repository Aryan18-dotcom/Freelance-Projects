import Link from "next/link";
import { business } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/" aria-label="Dhasu Event Organiser home">
            <span className="brand-mark"><span>D</span><i /></span>
            <span className="brand-copy"><strong>DHASU</strong><small>EVENT ORGANISER</small></span>
          </Link>
          <p>Good people. Great sound.<br />Unforgettable celebrations.</p>
        </div>
        <nav className="footer-column" aria-label="Explore">
          <span className="footer-label">EXPLORE</span>
          <Link href="/#services">Our services</Link>
          <Link href="/#gallery">Event gallery</Link>
          <Link href="/#packages">Packages</Link>
          <Link href="/contact">Contact us</Link>
        </nav>
        <div className="footer-column">
          <span className="footer-label">CONTACT</span>
          <a href={`tel:${business.phoneDisplay.replace(/[^\d+]/g, "")}`}>{business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <span>{business.hours}</span>
          <span>Bhandup West, Mumbai</span>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>© {new Date().getFullYear()} Dhasu Event Organiser. All rights reserved.</span>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/#home">Back to top ↑</Link>
        </nav>
        <span className="footer-credit">Made for the moments that matter.</span>
      </div>
    </footer>
  );
}
