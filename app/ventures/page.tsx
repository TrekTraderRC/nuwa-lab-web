import type { Metadata } from 'next';
import { VentureCard } from '@/components/venture-card';
import { SectionCta } from '@/components/section-cta';
import { Reveal } from '@/components/reveal';
import { ventures } from '@/lib/content';
export const metadata: Metadata = { title: 'Our Ventures', description: 'Explore the research-led technology initiatives being developed at NUWA Lab.' };
export default function VenturesPage() { return <><section className="page-hero"><div className="page-ambient"/><div className="container"><Reveal><span className="eyebrow">Portfolio / Active initiatives</span><h1>Technology with <span className="accent-text">a purpose.</span></h1><p>Each initiative brings together research, product development and commercial insight around a practical challenge. Our initial portfolio focuses on AI for Healthcare and accessibility.</p></Reveal></div></section><section className="section section-tight"><div className="container"><div className="venture-grid">{ventures.map((v, i)=><VentureCard key={v.slug} venture={v} index={i}/>)}</div></div></section><SectionCta/></>; }
