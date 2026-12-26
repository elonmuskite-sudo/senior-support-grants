import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, CircleHelp } from "lucide-react";
import { PageCta, PageIntro } from "../components/site-content";

export const Route = createFileRoute("/questions")({
  head: () => ({ meta: [
    { title: "Frequently Asked Questions | Senior Taxpayers Grant" },
    { name: "description", content: "Answers to common questions about the independent Senior Taxpayers Grant, eligibility, applications, and online safety." },
    { property: "og:title", content: "Frequently Asked Questions | Senior Taxpayers Grant" },
    { property: "og:description", content: "Clear answers about the program, current requirements, and protecting your information." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: QuestionsPage,
});

const faqs = [
  { question: "Is the Senior Taxpayers Grant a government program?", answer: "No. It is distributed by an independent non-governmental organization. It is not a tax refund, pension, government benefit, or tax authority service." },
  { question: "How much is the grant?", answer: "The grant name alone does not establish an award amount. Check a current, official program notice for the amount and any award conditions; do not rely on an old post or an unsolicited promise." },
  { question: "Who is eligible?", answer: "Eligibility depends on the current program rules. Confirm any age, location, taxpayer-status, income, or document requirements in the current official guidance." },
  { question: "Can I apply on this website?", answer: "No. This website provides program information and does not collect applications or sensitive documents. Use only the application channel named in verified current program instructions." },
  { question: "Is there an application fee?", answer: "Check the current official program notice for any stated costs or fees. Be cautious about urgent requests for payment, gift cards, cryptocurrency, passwords, or one-time security codes, and verify any request independently before acting." },
  { question: "What should I do if someone contacts me unexpectedly?", answer: "Do not reply with personal documents or security details. Pause, avoid using links or phone numbers in the message, and verify the organization and program through a source you find independently." },
  { question: "Where can I get tax or government-benefit advice?", answer: "This program is separate from government services. For tax filings, refunds, pensions, or public benefits, contact the relevant official government agency directly." },
];

function QuestionsPage() {
  return <main className="inner-page">
    <PageIntro eyebrow="Frequently asked questions" title="Good questions deserve clear answers." description="Here are straightforward answers about the grant, the application process, and what to check before you respond to a message." />
    <div className="site-width page-body questions-layout">
      <div className="faq-list">{faqs.map((faq, index) => <details className="faq-item" key={faq.question} open={index === 0}><summary><span>{faq.question}</span><span className="faq-chevron"><ChevronDown size={18} aria-hidden="true" /></span></summary><div className="faq-answer"><p>{faq.answer}</p></div></details>)}</div>
      <aside className="faq-aside"><div className="aside-icon"><CircleHelp size={22} aria-hidden="true" /></div><p className="eyebrow">Still unsure?</p><h2>Take a moment to verify.</h2><p>Eligibility, award amounts, dates, and documents should all come from current, official program instructions.</p><Link to="/eligibility" className="inline-link">Eligibility checklist <ArrowRight size={15} aria-hidden="true" /></Link><div className="faq-aside-rule"/><Link to="/safety" className="text-action">Open the safety guide <span aria-hidden="true">↗</span></Link></aside>
      <PageCta title="Keep your information safe." to="/safety" label="Read the safety guide">Know what to verify before sharing personal or financial details.</PageCta>
    </div>
  </main>;
}