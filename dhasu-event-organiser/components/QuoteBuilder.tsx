"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarDays, Check, MapPin } from "./Icons";
import { business } from "@/lib/content";

const eventTypes = ["Wedding / Sangeet", "Birthday / Family party", "DJ / Sound / Lighting", "Corporate / Society event", "Other celebration"];
const addOns = ["Anchor / Host", "Magician / Artist", "LED dance floor", "Extra sound & lighting", "Karaoke"];

export default function QuoteBuilder() {
  const [event, setEvent] = useState(eventTypes[0]);
  const [date, setDate] = useState("");
  const [area, setArea] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [guestCount, setGuestCount] = useState("");

  const toggle = (item: string) => setSelected((prev) => prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]);
  const submit = () => {
    const message = [
      "Hi Dhasu Event Organiser, I would like a quote for my event.",
      `Event: ${event}`,
      `Date: ${date || "To be confirmed"}`,
      `Venue / Area: ${area || "To be confirmed"}`,
      `Approx. guests: ${guestCount || "To be confirmed"}`,
      `Add-ons: ${selected.length ? selected.join(", ") : "Please suggest"}`,
      "Please share availability and package details."
    ].join("\n");
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="quote-card">
      <div className="quote-top">
        <span className="eyebrow"><span className="eyebrow-dot" /> YOUR EVENT, YOUR WAY</span>
        <h3>Let’s make<br /><em>something memorable.</em></h3>
        <p>Tell us a little about your celebration. We’ll take it from here.</p>
      </div>
      <div className="quote-fields">
        <label className="field-label" htmlFor="quote-event">What are we celebrating?</label>
        <select id="quote-event" value={event} onChange={(e) => setEvent(e.target.value)}>
          {eventTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
        <div className="field-row">
          <label className="field-wrap"><span className="field-label">Event date</span><span className="field-icon"><CalendarDays size={16} /><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></span></label>
          <label className="field-wrap"><span className="field-label">Venue / area</span><span className="field-icon"><MapPin size={16} /><input placeholder="e.g. Mulund West" value={area} onChange={(e) => setArea(e.target.value)} /></span></label>
        </div>
        <label className="field-label" htmlFor="quote-guests">Approx. guest count</label>
        <select id="quote-guests" value={guestCount} onChange={(e) => setGuestCount(e.target.value)}>
          <option value="">Choose guest count</option>
          <option>Up to 50</option><option>50–150</option><option>150–300</option><option>300+</option>
        </select>
        <div className="field-label add-on-label" id="quote-addons-label">Add a little extra</div>
        <div className="addon-list" role="group" aria-labelledby="quote-addons-label">
          {addOns.map((item) => <button type="button" className={`addon ${selected.includes(item) ? "selected" : ""}`} aria-pressed={selected.includes(item)} key={item} onClick={() => toggle(item)}>{selected.includes(item) && <Check size={13} />}{item}</button>)}
        </div>
        <button type="button" className="button button-gold quote-submit" onClick={submit}>Build my enquiry <ArrowUpRight size={17} /></button>
        <p className="quote-footnote">No forms to wait on. Your details open directly in WhatsApp.</p>
      </div>
    </div>
  );
}
