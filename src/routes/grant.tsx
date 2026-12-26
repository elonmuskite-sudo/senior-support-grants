import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { InfoBanner, PageCta, PageIntro, SectionHeading } from "../components/site-content";

export const Route = createFileRoute("/grant")({
  head: () => ({ meta: [
    { title: "About the Grant | Senior Taxpayers Grant" },
    { name: "description", content: "Understand the purpose of the independent Senior Taxpayers Grant and what to verify in current program guidance." },
    { property: "og:title", content: "About the Grant | Senior Taxpayers Grant" },
    { property: "og:description", content: "An independent community grant program for older taxpayers, explained clearly." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GrantPage,
});

function GrantPage() {
  return <main className="inner-page">
    <PageIntro eyebrow="The program" title="A community grant, explained clearly." description="The Senior Taxpayers Grant is a non-governmental program intended to provide support for older taxpayers. Here is how to understand the program and what to confirm before taking a next step." />
    <div className="site-width page-body">
      <InfoBanner title="This is not a government benefit">The Senior Taxpayers Grant is run by an independent organization. It is not a tax refund, government pension, tax authority service, or guaranteed public benefit.</InfoBanner>
      <section className="editorial-split">
        <div><p className="eyebrow">Support with dignity</p><h2>People deserve to know what they are saying yes to.</h2></div>
        <div className="editorial-copy"><p>This website is here to make program information easier to understand. Before applying, read the current program notice so you know who may qualify, when applications are accepted, what information is needed, and how decisions are shared.</p><p>Grant amounts, application dates, and eligibility requirements are not universal. They should be taken only from the current official program guidance—not from a forwarded message, an old post, or an unverified caller.</p></div>
      </section>
      <section className="values-grid">
        <article className="value-card"><span className="value-icon"><HeartHandshake size={23} aria-hidden="true" /></span><span className="value-label">01 / RESPECT</span><h3>Clear, human guidance</h3><p>Information should be understandable, unhurried, and centered on the people it is meant to serve.</p></article>
        <article className="value-card value-card-olive"><span className="value-icon"><ShieldCheck size={23} aria-hidden="true" /></span><span className="value-label">02 / CARE</span><h3>Your information matters</h3><p>Take care with personal documents and use only a channel you have independently confirmed.</p></article>
        <article className="value-card value-card-clay"><span className="value-icon"><Sparkles size={23} aria-hidden="true" /></span><span className="value-label">03 / CLARITY</span><h3>No promises without proof</h3><p>Check the current terms before relying on an amount, deadline, or eligibility claim.</p></article>
      </section>
      <section className="details-panel"><div className="details-panel-mark">A</div><div><p className="eyebrow">A note about official information</p><h2>Use the current program notice as your source of truth.</h2><p>Program-specific details belong in a dated, official grant notice. If a message or website gives you different dates, asks you to act immediately, or promises a guaranteed award, pause and verify it before responding.</p><Link to="/safety" className="inline-link">Read the online safety guide <ArrowRight size={16} aria-hidden="true" /></Link></div></section>
      <PageCta title="Not sure what to check?" to="/eligibility" label="Open the eligibility guide">Use our checklist to review the important questions before sharing an application or personal information.</PageCta>
    </div>
  </main>;
}