import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";

export default function NotFound() {
  return <>
    <Header />
    <main id="main-content" className="not-found-page">
      <div>
        <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> 404 · PAGE NOT FOUND</p>
        <h1>Let’s find the<br />right occasion.</h1>
        <Link className="button button-gold" href="/">Back to the homepage</Link>
      </div>
    </main>
    <SiteFooter />
  </>;
}
