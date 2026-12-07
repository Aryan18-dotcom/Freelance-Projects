"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "./Icons";
import { business } from "@/lib/content";

const links = [
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const quote = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent("Hi Dhasu Event Organiser, I would like to enquire about an event.")}`;
  const getHref = (href: string) => href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Dhasu Event Organiser home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><span>D</span><i /></span>
          <span className="brand-copy"><strong>DHASU</strong><small>EVENT ORGANISER</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={getHref(link.href)}>{link.label}</Link>)}
        </nav>
        <a className="header-cta" href={quote} target="_blank" rel="noreferrer">
          Plan your event <ArrowUpRight size={16} />
        </a>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav className={`mobile-nav ${open ? "is-open" : ""}`} id="mobile-navigation" aria-label="Mobile navigation" aria-hidden={!open}>
        {links.map((link) => <Link key={link.href} href={getHref(link.href)} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <a href={quote} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Plan your event <ArrowUpRight size={16} /></a>
      </nav>
    </header>
  );
}
