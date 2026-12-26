import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, CircleHelp, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Senior Taxpayers Grant | Clear, respectful support" },
      { name: "description", content: "Learn about the independent Senior Taxpayers Grant, review what to verify before applying, and protect your personal information." },
      { property: "og:title", content: "Senior Taxpayers Grant | Clear, respectful support" },
      { property: "og:description", content: "Straightforward information for older taxpayers exploring community grant support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="site-width home-hero-grid">
          <div className="home-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> A community support program</p>
            <h1>Support that honors the years behind you.</h1>
            <p className="home-lede">The Senior Taxpayers Grant is an independent program created to help older taxpayers find clear information and a respectful path to support.</p>
            <div className="hero-actions">
              <Link to="/grant" className="button button-primary">Explore the grant <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link to="/eligibility" className="text-action">What to check first <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="home-assurance"><ShieldCheck size={19} aria-hidden="true" /><span>Independent, non-governmental information. No pressure. No guesswork.</span></div>
          </div>

          <div className="hero-illustration" aria-hidden="true">
            <div className="illustration-sun" />
            <div className="illustration-rings" />
            <div className="illustration-card">
              <div className="illustration-card-top"><span className="illustration-kicker">A GOOD PLACE TO BEGIN</span><span className="illustration-spark">✳</span></div>
              <div className="illustration-seal">S<span>G</span></div>
              <p>Clear information.<br />A supported next step.</p>
              <div className="illustration-rule"><span /></div>
              <div className="illustration-card-foot"><span>Senior Taxpayers Grant</span><span>01 / 03</span></div>
            </div>
            <div className="floating-note note-top"><span className="note-mark">✓</span> Start with the facts</div>
            <div className="floating-note note-bottom"><span className="note-mark note-mark-gold">✳</span> Your dignity comes first</div>
          </div>
        </div>
      </section>

      <section className="trust-band">
        <div className="site-width trust-band-inner">
          <div className="trust-band-icon"><ShieldCheck size={21} aria-hidden="true" /></div>
          <div><p className="trust-band-label">A clear distinction</p><p className="trust-band-copy">This is an independent community program — not a government benefit or tax authority.</p></div>
          <Link to="/about" className="trust-band-link">How we work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section-padding intro-section">
        <div className="site-width">
          <div className="section-heading">
            <p className="eyebrow">A more human way to get started</p>
            <h2>Good guidance should feel <em>straightforward.</em></h2>
            <p>Start with what matters, take your time, and use current program instructions before sharing any information.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon"><BookOpenCheck size={22} aria-hidden="true" /></div><span className="feature-number">01</span><h3>Understand the program</h3><p>See what the grant is, what it is not, and where to look for current program terms.</p><Link to="/grant" className="card-link">About the grant <ArrowRight size={15} aria-hidden="true" /></Link></article>
            <article className="feature-card feature-card-warm"><div className="feature-icon"><ShieldCheck size={22} aria-hidden="true" /></div><span className="feature-number">02</span><h3>Check before you apply</h3><p>Review the questions every applicant should be able to answer from official guidance.</p><Link to="/eligibility" className="card-link">Eligibility guide <ArrowRight size={15} aria-hidden="true" /></Link></article>
            <article className="feature-card feature-card-green"><div className="feature-icon"><CircleHelp size={22} aria-hidden="true" /></div><span className="feature-number">03</span><h3>Keep your information safe</h3><p>Know what to verify and how to recognize a request that deserves a second look.</p><Link to="/safety" className="card-link">Stay safe online <ArrowRight size={15} aria-hidden="true" /></Link></article>
          </div>
        </div>
      </section>

      <section className="path-section section-padding">
        <div className="site-width path-grid">
          <div className="path-copy"><p className="eyebrow eyebrow-light">Before you begin</p><h2>A careful first step is a <em>strong</em> first step.</h2><p>Grant details can differ from one program period to another. Take a moment to confirm the current requirements and application channel before acting.</p><Link to="/apply" className="button button-light">Read the application guide <ArrowRight size={17} aria-hidden="true" /></Link></div>
          <div className="path-checklist">
            <div className="checklist-heading"><span>YOUR QUICK CHECKLIST</span><span className="checklist-dots">● ● ●</span></div>
            <div className="checklist-item"><span className="check-number">1</span><div><strong>Confirm the source</strong><p>Make sure the program information comes from a channel you can verify.</p></div></div>
            <div className="checklist-item"><span className="check-number">2</span><div><strong>Read the current terms</strong><p>Check eligibility, timing, documents and how decisions are communicated.</p></div></div>
            <div className="checklist-item"><span className="check-number">3</span><div><strong>Share only what is required</strong><p>Use the channel named in the official instructions, not an unexpected link.</p></div></div>
            <p className="checklist-note"><ShieldCheck size={16} aria-hidden="true" /> This information website does not collect applications or sensitive documents.</p>
          </div>
        </div>
      </section>

      <section className="closing-section section-padding"><div className="site-width closing-card"><div><p className="eyebrow">Questions are welcome</p><h2>Clarity first. Always.</h2><p>Explore common questions, learn how this independent program is different, and make your next move when you feel ready.</p></div><Link to="/questions" className="button button-primary">Visit the FAQs <ArrowRight size={17} aria-hidden="true" /></Link></div></section>
    </main>
  );
}