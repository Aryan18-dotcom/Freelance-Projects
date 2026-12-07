import Image from "next/image";
import Header from "@/components/Header";
import QuoteBuilder from "@/components/QuoteBuilder";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import { ArrowDownRight, ArrowUpRight, Check, Clock3, Headphones, MapPin, MessageCircle, Phone, Send, Sparkles, Star, Users, Zap } from "@/components/Icons";
import { business, gallery, packages, services, testimonials } from "@/lib/content";

const wa = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent("Hi Dhasu Event Organiser, please share your event packages and availability.")}`;

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label="Atmospheric event stage with lighting" />
          <div className="hero-shade" />
          <div className="hero-content page-shell">
            <div className="hero-copy">
              <span className="hero-origin"><span /> MUMBAI · EST. 2008</span>
              <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> EVENTS THAT FEEL LIKE YOU</span>
              <h1>Make the<br /><em>moment</em> matter.</h1>
              <p className="hero-lede">The right music. The perfect atmosphere. A celebration that stays with you long after the lights come down.</p>
              <div className="hero-actions">
                <a className="button button-gold" href={wa} target="_blank" rel="noreferrer">Plan your celebration <ArrowUpRight size={17} /></a>
                <a className="text-link text-link-light" href="#services">Explore what we do <ArrowDownRight size={17} /></a>
              </div>
            </div>
            <div className="hero-side-note"><span>01 / 04</span><i /> <span>WEDDINGS · DJ · EVENTS</span></div>
            <div className="hero-bottom">
              <div className="hero-stat"><strong>Since 2008</strong><span>Making Mumbai celebrate</span></div>
              <div className="hero-stat"><strong>One team.</strong><span>From sound to showtime.</span></div>
              <div className="hero-location"><MapPin size={15} /><span>Bhandup West, Mumbai</span></div>
            </div>
          </div>
          <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><div /></div>
        </section>

        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((copy) => <span className="marquee-copy" key={copy}>
              <span>WEDDINGS & SANGEET</span><i>✳</i><span>DJ & SOUND</span><i>✳</i><span>LIGHTING</span><i>✳</i><span>MOMENTS THAT MOVE YOU</span><i>✳</i>
            </span>)}
          </div>
        </div>

        <section className="intro-section section-pad">
          <div className="page-shell intro-grid">
            <Reveal><span className="eyebrow"><span className="eyebrow-dot" /> THE DHASU EXPERIENCE</span></Reveal>
            <Reveal className="intro-main">
              <h2>Good events are planned.<br /><em>Great ones are felt.</em></h2>
              <p>We bring people, music, and moments together. With years of on-ground experience and a hands-on team, Dhasu Event Organiser takes care of the details so you can be present for the celebration.</p>
              <a className="text-link" href="#experience">Get to know us <ArrowUpRight size={16} /></a>
            </Reveal>
            <Reveal className="intro-stamp"><div className="stamp-ring"><span>EST.</span><strong>2008</strong><span>MUMBAI · INDIA</span><i>✳</i></div></Reveal>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-shell">
            <Reveal className="section-heading">
              <div><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> WHAT WE DO</span><h2>Every reason<br />to <em>celebrate.</em></h2></div>
              <p>From a close-knit family gathering to a room full of dancing guests, we bring the right energy and the right people to every occasion.</p>
            </Reveal>
            <div className="service-grid">
              {services.map((service, index) => (
                <Reveal className={`service-card service-card-${index + 1}`} key={service.number}>
                  <div className="service-photo"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 768px) 100vw, 50vw" /></div>
                  <div className="service-overlay" />
                  <div className="service-number">{service.number}</div>
                  <div className="service-content">
                    <span className="eyebrow eyebrow-light">{service.eyebrow}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>{service.items.slice(0, 3).map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
                    <div className="service-bottom"><span>{service.price}</span><a href={wa} target="_blank" rel="noreferrer" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={18} /></a></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="page-shell experience-grid">
            <Reveal className="experience-visual">
              <div className="experience-photo"><Image src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1300&q=85" alt="Live event production and lighting" fill sizes="(max-width: 768px) 100vw, 50vw" /></div>
              <div className="experience-note"><span className="note-icon"><Headphones size={20} /></span><div><strong>Behind every great night</strong><small>There’s a team that cares.</small></div></div>
              <div className="experience-vertical">EXPERIENCE THAT SHOWS</div>
            </Reveal>
            <Reveal className="experience-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> EXPERIENCE, NOT JUST EQUIPMENT</span>
              <h2>We know what<br />makes a room <em>come alive.</em></h2>
              <p>Event production is more than speakers and lights. It’s knowing when to build the energy, when to make space for a moment, and how to keep everything running smoothly.</p>
              <div className="proof-list">
                <div><span className="proof-icon"><Clock3 size={18} /></span><div><strong>18+ years on the ground</strong><small>Experience across celebrations and events.</small></div></div>
                <div><span className="proof-icon"><Zap size={18} /></span><div><strong>Equipment & coordination</strong><small>Sound, lighting and event support under one roof.</small></div></div>
                <div><span className="proof-icon"><Users size={18} /></span><div><strong>Artists, anchors & more</strong><small>A connected team for the whole experience.</small></div></div>
              </div>
              <a className="text-link" href="#packages">Find your event package <ArrowUpRight size={16} /></a>
            </Reveal>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="page-shell">
            <Reveal className="section-heading gallery-heading">
              <div><span className="eyebrow"><span className="eyebrow-dot" /> MOMENTS IN MOTION</span><h2>Some nights<br /><em>stay with you.</em></h2></div>
              <p>A glimpse of the atmosphere we love creating. Replace these temporary editorial images with Dhasu’s own event photographs before launch.</p>
            <a className="text-link" href={wa} target="_blank" rel="noreferrer">See what we can create <ArrowUpRight size={16} /></a>
            </Reveal>
            <div className="gallery-grid">
              {gallery.map((item, index) => <Reveal className={`gallery-item gallery-item-${index + 1}`} key={item.title}>
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 33vw" />
                <div className="gallery-gradient" /><span className="gallery-category">{item.category}</span><h3>{item.title}</h3>
                <span className="gallery-arrow"><ArrowUpRight size={17} /></span>
                <a className="gallery-link" href="#quote" aria-label={`Ask us about creating an event like ${item.title}`} />
              </Reveal>)}
            </div>
          </div>
        </section>

        <section className="packages-section section-pad" id="packages">
          <div className="page-shell">
            <Reveal className="section-heading">
              <div><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> START WITH A PLAN</span><h2>Good energy.<br /><em>Clear packages.</em></h2></div>
              <p>Every venue and celebration is different. These indicative ranges help you begin; we’ll tailor the final quote to your event.</p>
            </Reveal>
            <div className="package-grid">
              {packages.map((pkg) => <Reveal className={`package-card ${pkg.featured ? "package-featured" : ""}`} key={pkg.name}>
                {pkg.featured && <span className="package-badge"><Sparkles size={13} /> MOST REQUESTED</span>}
                <span className="package-type">{pkg.type}</span><h3>{pkg.name}</h3><div className="package-price">{pkg.price}</div><p className="package-note">{pkg.note}</p>
                <div className="package-rule" /><ul>{pkg.includes.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
                <a className={`button ${pkg.featured ? "button-gold" : "button-outline"}`} href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hi, please share details for the ${pkg.name} package.`)}`} target="_blank" rel="noreferrer">Ask about this package <ArrowUpRight size={16} /></a>
              </Reveal>)}
            </div>
            <p className="package-disclaimer">Prices are indicative and may vary by date, venue, duration, guest count, equipment and selected artists.</p>
          </div>
        </section>

        <section className="testimonials-section section-pad">
          <div className="page-shell testimonial-grid">
            <Reveal className="testimonial-intro"><span className="eyebrow"><span className="eyebrow-dot" /> WORD OF THE NIGHT</span><h2>It means more<br />when <em>you say it.</em></h2><p>We value every client who trusts us with their special moments.</p><div className="testimonial-rating"><span><Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /></span><small>Review highlights · verify before publishing</small></div></Reveal>
            <div className="testimonial-list">
              {testimonials.map((review, i) => <Reveal className="testimonial-card" key={review.quote}><div className="review-mark">“</div><p>{review.quote}</p><div className="review-by"><div className="review-avatar">{i + 1}</div><div><strong>{review.name}</strong><small>{review.context}</small></div></div></Reveal>)}
            <p className="review-note">These are paraphrased review themes from supplied business information, not verbatim endorsements. Replace with approved review excerpts and link to their original source.</p>
          </div>
        </div>
      </section>

      <section className="quote-section section-pad" id="quote">
        <div className="page-shell quote-layout">
          <Reveal className="quote-intro"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> LET’S GET THE DETAILS</span><h2>Your occasion.<br />Our <em>next favourite.</em></h2><p>Share the essentials and we’ll help shape the sound, setup and flow of your event.</p><div className="quote-contact"><a href={`tel:${business.phoneDisplay.replace(/[^\d+]/g, "")}`}><span><PhoneIcon /></span><div><small>CALL HASMUKH</small><strong>{business.phoneDisplay}</strong></div></a><a href={`mailto:${business.email}`}><span><Send size={17} /></span><div><small>WRITE TO US</small><strong>{business.email}</strong></div></a></div></Reveal>
          <Reveal><QuoteBuilder /></Reveal>
        </div>
      </section>

      <section className="area-strip"><div className="page-shell area-inner"><MapPin size={17} /><span>Rooted in Bhandup West.</span><strong>Celebrating across Mumbai.</strong><span className="area-detail">{business.serviceArea}</span></div></section>
      </main>
      <div className="mobile-quick-contact" aria-label="Quick contact">
        <a href={`tel:${business.phoneDisplay.replace(/[^\d+]/g, "")}`}><Phone size={17} /> Call us</a>
        <a href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
      </div>
      <SiteFooter />
    </>
  );
}

function PhoneIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.04 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68A2 2 0 0 1 22 16.92z"/></svg>;
}
