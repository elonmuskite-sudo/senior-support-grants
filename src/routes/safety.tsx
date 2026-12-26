import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, BadgeCheck, CircleCheck, LockKeyhole, ShieldAlert } from "lucide-react";
import { BulletList, InfoBanner, PageCta, PageIntro, SectionHeading } from "../components/site-content";

export const Route = createFileRoute("/safety")({
  head: () => ({ meta: [
    { title: "Online Safety Guide | Senior Taxpayers Grant" },
    { name: "description", content: "Learn how to verify grant-related messages and protect your identity, accounts, and personal documents." },
    { property: "og:title", content: "Online Safety Guide | Senior Taxpayers Grant" },
    { property: "og:description", content: "Practical, careful steps for checking messages and protecting personal information." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SafetyPage,
});

function SafetyPage() {
  return <main className="inner-page safety-page">
    <PageIntro eyebrow="Online safety" title="A real opportunity should stand up to a careful check." description="Grant-related messages can be copied or misused. A few simple checks can help you pause, verify, and keep control of your information." />
    <div className="site-width page-body">
      <InfoBanner title="You are in control of the pace">It is okay to stop, ask for help, and verify a request before responding. No message should pressure you into sharing a password or security code.</InfoBanner>
      <section className="safety-grid">
        <article className="safety-panel safety-panel-good"><div className="safety-panel-heading"><span className="safety-heading-icon"><BadgeCheck size={21} aria-hidden="true" /></span><div><p className="eyebrow">Good practice</p><h2>Before you respond</h2></div></div><BulletList items={["Find the organization's contact information independently rather than using a link in an unexpected message.", "Confirm the grant name, current dates, application steps, and requested documents in a current official notice.", "Ask someone you trust to review a message if anything feels confusing or rushed.", "Keep copies of messages and application instructions for your records.", "Share only what the verified application process specifically requires."]} /></article>
        <article className="safety-panel safety-panel-alert"><div className="safety-panel-heading"><span className="safety-heading-icon"><AlertTriangle size={21} aria-hidden="true" /></span><div><p className="eyebrow">Pause and verify</p><h2>Warning signs to notice</h2></div></div><BulletList items={["Pressure to act immediately or keep the offer secret.", "A request for a password, PIN, one-time code, or remote access to your device.", "A demand for gift cards, cryptocurrency, or an unexpected payment to release a grant.", "A link or caller that cannot be matched to independently confirmed program information.", "A guaranteed award claim before you have reviewed the eligibility and decision process."]} /></article>
      </section>
      <section className="safe-share"><div className="safe-share-icon"><LockKeyhole size={23} aria-hidden="true" /></div><div><p className="eyebrow">Personal information</p><h2>Check the channel before sending documents.</h2><p>A legitimate application may ask for supporting information. First verify that the request is current, necessary, and submitted through the channel named in official instructions. Never share passwords or one-time security codes.</p></div></section>
      <section className="if-contacted"><div className="if-contacted-icon"><ShieldAlert size={20} aria-hidden="true" /></div><div><strong>If you think a message may be fraudulent</strong><p>Do not click its links, send money, or provide account access. Save the message, block or report the sender using your device or service's tools, and contact the organization using details you found independently.</p></div></section>
      <div className="safety-bottom-links"><Link to="/about" className="inline-link">How the program is different <ArrowRight size={16} aria-hidden="true" /></Link><span aria-hidden="true">·</span><Link to="/questions" className="inline-link">Read the FAQs <ArrowRight size={16} aria-hidden="true" /></Link></div>
      <PageCta title="Review the program before you act." to="/grant" label="About the grant">Learn what the Senior Taxpayers Grant is—and what it is not.</PageCta>
    </div>
  </main>;
}