import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, HeartHandshake, ShieldCheck } from "lucide-react";
import { InfoBanner, PageCta, PageIntro } from "../components/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About | Senior Taxpayers Grant" },
    { name: "description", content: "Learn about the independent, non-governmental organization behind the Senior Taxpayers Grant information website." },
    { property: "og:title", content: "About | Senior Taxpayers Grant" },
    { property: "og:description", content: "A community-led grant program, distinct from government services and tax authorities." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <main className="inner-page">
    <PageIntro eyebrow="About this program" title="Independent by design. Clear by choice." description="The Senior Taxpayers Grant is distributed by a non-governmental organization. This site is designed to explain the program in plain language and help visitors approach it carefully." />
    <div className="site-width page-body">
      <InfoBanner title="We are not a government agency">This grant is not administered by a tax authority, pension office, or government department. It is separate from public benefits and tax refunds.</InfoBanner>
      <section className="about-story"><div className="about-story-visual"><div className="about-visual-circle"><span>INDEPENDENT</span><strong>People<br />before<br /><em>paperwork.</em></strong><span>COMMUNITY SUPPORT</span></div><div className="about-visual-caption">A program should be easy to understand before anyone is asked to act.</div></div><div className="about-story-copy"><p className="eyebrow">Our approach</p><h2>Support should come with understanding.</h2><p>People deserve a clear explanation of what a grant is, who may qualify, what is being requested, and how to take a safe next step. Our information pages are meant to help with those questions—not to replace official program rules.</p><p>We keep a clear line between community grant support and government services. If you are looking for a tax filing, tax refund, pension, or public benefit, consult the relevant official government source.</p><Link to="/grant" className="inline-link">Understand the grant <ArrowRight size={16} aria-hidden="true" /></Link></div></section>
      <section className="about-principles"><div className="principle"><span><Building2 size={21} aria-hidden="true" /></span><div><h3>Clearly independent</h3><p>We do not present this grant as a government benefit, tax service, or guaranteed entitlement.</p></div></div><div className="principle"><span><HeartHandshake size={21} aria-hidden="true" /></span><div><h3>Respect at every step</h3><p>Information should be straightforward, accessible, and free from pressure tactics.</p></div></div><div className="principle"><span><ShieldCheck size={21} aria-hidden="true" /></span><div><h3>Careful with personal details</h3><p>Visitors should verify an application channel before sharing anything sensitive.</p></div></div></section>
      <PageCta title="Want to know what to watch for?" to="/safety" label="Read the safety guide">Learn simple ways to check a message or request before you respond.</PageCta>
    </div>
  </main>;
}