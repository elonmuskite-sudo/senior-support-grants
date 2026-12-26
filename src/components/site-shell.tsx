import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu } from "lucide-react";

const navigation = [
  { label: "The grant", to: "/grant" as const },
  { label: "Eligibility", to: "/eligibility" as const },
  { label: "How to apply", to: "/apply" as const },
  { label: "About", to: "/about" as const },
  { label: "FAQs", to: "/questions" as const },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-width header-row">
        <Link to="/" className="wordmark" aria-label="Senior Taxpayers Grant home">
          <span className="wordmark-overline">COMMUNITY SUPPORT PROGRAM</span>
          <span className="wordmark-name">Senior Taxpayers <strong>Grant</strong></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <Link key={item.to} to={item.to} className="nav-link">{item.label}</Link>)}
        </nav>
        <Link to="/apply" className="header-cta">Application guide <ArrowRight size={15} aria-hidden="true" /></Link>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><Menu size={21} aria-hidden="true" /><span>Menu</span></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <Link key={item.to} to={item.to} className="mobile-nav-link">{item.label}<span aria-hidden="true">↗</span></Link>)}
            <Link to="/apply" className="mobile-nav-cta">Read application guidance <ArrowRight size={16} aria-hidden="true" /></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-top">
        <div className="footer-brand">
          <Link to="/" className="footer-wordmark">Senior Taxpayers <strong>Grant</strong></Link>
          <p>Clear, respectful information for older taxpayers exploring community grant support.</p>
          <span className="footer-independent">An independent, non-governmental program</span>
        </div>
        <div className="footer-links-group"><span className="footer-heading">Explore</span><Link to="/grant">The grant</Link><Link to="/eligibility">Eligibility guide</Link><Link to="/apply">How to apply</Link></div>
        <div className="footer-links-group"><span className="footer-heading">Helpful information</span><Link to="/about">About this program</Link><Link to="/questions">Frequently asked questions</Link><Link to="/safety">Online safety guide</Link></div>
        <div className="footer-note"><span className="footer-heading">Please remember</span><p>This website is not operated by a government agency or tax authority. Always check the latest program instructions before sharing personal information.</p></div>
      </div>
      <div className="site-width footer-bottom"><span>Senior Taxpayers Grant</span><span>Information designed to be clear, careful, and respectful.</span><Link to="/safety">Protect your information <ArrowRight size={14} aria-hidden="true" /></Link></div>
    </footer>
  );
}