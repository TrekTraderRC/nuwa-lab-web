import Link from 'next/link';
import Script from 'next/script';
import { ArrowRight, ArrowUpRight, FlaskConical, Layers3, Rocket, HeartPulse, Sprout, TrendingUp, ShieldCheck, Bot, Boxes, } from 'lucide-react';
import { HeroBackdrop } from '@/components/hero-backdrop';
import { Orbit } from '@/components/orbit';
import { Reveal } from '@/components/reveal';
import { VentureCard } from '@/components/venture-card';
import { SectionCta } from '@/components/section-cta';
import { ventures } from '@/lib/content';

const domains = [
  { label: 'AI for Healthcare', icon: HeartPulse },
  { label: 'AI for Agriculture', icon: Sprout },
  { label: 'AI for Finance', icon: TrendingUp },
  { label: 'Cybersecurity', icon: ShieldCheck },
  { label: 'Physical AI', icon: Bot },
  { label: 'Software Engineering', icon: Boxes },
];
const capabilities = [
  { icon: FlaskConical, num: '01 / DISCOVER', title: 'Research & Development', text: 'Original research, core algorithms and differentiated intellectual property underpin what we build.' },
  { icon: Layers3, num: '02 / TRANSLATE', title: 'Product Commercialisation', text: 'We turn technical capability into practical AI products, enterprise solutions and services shaped by real needs.' },
  { icon: Rocket, num: '03 / SCALE', title: 'Venture Incubation', text: 'Project-led teams have a path to independent products, commercial operation and scalable ventures.' },
];
export default function Home() {
  return <>
    <Script src="/visuals/hero-flow.js" strategy="afterInteractive" />
    <section className="hero-section">
      <HeroBackdrop />
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow"><span className="eyebrow-spark"/> Research-driven venture studio</span>
          <h1>From research<br/>to <span className="accent-text">innovation.</span><br/>From innovation<br/>to <span className="accent-text">commercial value.</span></h1>
          <p className="hero-description">NUWA Lab unites scientific thinking, engineering and commercial expertise to translate original research into intelligent products, real-world solutions and scalable technology ventures.</p>
          <div className="hero-actions">
            <Link href="/#ventures" className="button button-primary">Explore our ventures <ArrowUpRight size={18}/></Link>
            <Link href="/#model" className="button button-secondary">Discover our approach <ArrowRight size={18}/></Link>
          </div>
          <div className="hero-tagline"><span/> Research is our foundation. Real-world impact is our direction.</div>
        </div>
        <div className="hero-visual"><Orbit /><div className="hero-visual-footnote"><span className="status-light"/> An integrated pathway from research to enterprise</div></div>
      </div>
      <div className="hero-domain-ribbon container">
        <div className="hero-domain-heading"><span className="domain-line"/><span>Exploring across disciplines</span></div>
        <div className="hero-domains" aria-label="Cross-disciplinary application areas">
          {domains.map(({ label, icon: Icon }) => (
            <span key={label} className="hero-domain">
              <Icon
                className="domain-icon"
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
    <div className="capability-strip"><div className="container strip-grid">{[['01', 'Research Led', 'Original ideas and applied science'], ['02', 'Technology First', 'AI engineering and product delivery'], ['03', 'Commercially Focused', 'Solutions designed for real needs']].map(([n, name, desc])=><div key={n} className="strip-item"><span className="strip-number">{n}</span><div><strong>{name}</strong><small>{desc}</small></div></div>)}</div></div>
    <section className="section ventures-section" id="ventures"><div className="container"><Reveal className="section-intro"><div><span className="eyebrow">Our active ventures</span><h2>Innovation with a <span className="accent-text">real-world purpose.</span></h2><p>Our current portfolio focuses on AI for Healthcare and Accessibility, addressing demanding workflows and meaningful human challenges.</p></div><span className="section-annotation">Active Initiatives&nbsp;&nbsp; / &nbsp;&nbsp;AI for Healthcare</span></Reveal><div className="venture-grid">{ventures.map((venture, i) => <VentureCard key={venture.slug} venture={venture} index={i}/>)}</div><Reveal className="section-bottom-link"><Link href="/ventures/" className="text-link">Explore all ventures <ArrowUpRight size={17}/></Link></Reveal></div></section>
    <section className="section model-section" id="model"><div className="container"><Reveal><span className="eyebrow">How we create value</span><h2>One studio. <span className="accent-text">Three connected capabilities.</span></h2><p className="section-lede">By connecting technical research, market insight and venture execution, promising ideas can move beyond the lab.</p></Reveal><div className="model-grid">{capabilities.map((cap, i) => <Reveal key={cap.num} delay={i*.1}><article className="model-card"><div className="model-icon"><cap.icon size={23}/></div><span className="tiny-label">{cap.num}</span><h3>{cap.title}</h3><p>{cap.text}</p></article></Reveal>)}</div></div></section>
    <section className="section about-section"><div className="container about-grid"><Reveal><span className="eyebrow">Built for outcomes</span><h2>More than a lab.<br/><span className="accent-text">A platform for progress.</span></h2><p>NUWA Lab is a unified research and commercialisation platform. Our ventures benefit from shared technical expertise, product thinking, intellectual property development and commercial direction.</p><Link href="/about/" className="text-link">Our approach <ArrowUpRight size={17}/></Link></Reveal><Reveal delay={.1} className="values-list">{['Research grounded in practical challenges','Products designed for real-world workflows','Responsible AI and human oversight','Venture models built for long-term value'].map((item, i)=><div className="value-item" key={item}><span>0{i+1}</span>{item}<ArrowUpRight size={17}/></div>)}</Reveal></div></section>
    <SectionCta />
  </>;
}
