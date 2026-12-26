import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-intro">
      <div className="site-width page-intro-inner">
        <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-lede">{description}</p>
      </div>
    </section>
  );
}

export function InfoBanner({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="info-banner"><div className="info-banner-icon"><ShieldCheck size={21} aria-hidden="true" /></div><div><h2>{title}</h2><div className="info-banner-copy">{children}</div></div></aside>;
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return <div className="content-heading">{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}<h2>{title}</h2>{children ? <div className="content-heading-copy">{children}</div> : null}</div>;
}

export function PageCta({ title, children, to, label }: { title: string; children: ReactNode; to: "/grant" | "/eligibility" | "/apply" | "/about" | "/questions" | "/safety"; label: string }) {
  return <section className="page-cta"><div><p className="eyebrow">Keep exploring</p><h2>{title}</h2><p>{children}</p></div><Link to={to} className="button button-primary">{label}<ArrowRight size={17} aria-hidden="true" /></Link></section>;
}

export function BulletList({ items }: { items: string[] }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>;
}