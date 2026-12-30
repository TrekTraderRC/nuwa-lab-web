import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, ImageIcon } from 'lucide-react';
import { getVenture, ventures } from '@/lib/content';
import { ProjectVisual } from '@/components/project-visual';
import { Reveal } from '@/components/reveal';
import { SectionCta } from '@/components/section-cta';

type Params = { params: Promise<{slug: string}> };
export function generateStaticParams() { return ventures.map(v => ({ slug: v.slug })); }
export async function generateMetadata({params}: Params): Promise<Metadata> {
  const { slug } = await params;
  const v = getVenture(slug);
  return { title: v?.title ?? 'Project', description: v?.intro ?? '' };
}
export default async function VenturePage({params}: Params) {
  const {slug} = await params;
  const venture = getVenture(slug);
  if (!venture) notFound();
  return <><section className="page-hero project-page-hero"><div className="page-ambient"/><div className="container"><Reveal><Link className="back-link" href="/ventures/"><ArrowLeft size={15}/> All ventures</Link><span className="eyebrow">Venture / {venture.number} &nbsp;·&nbsp; {venture.sector}</span><h1>{venture.headline}</h1><p>{venture.intro}</p><div className="project-hero-actions">{venture.externalDemo ? <a className="button button-primary" href={venture.externalDemo} target="_blank" rel="noopener noreferrer">Visit external demo <ExternalLink size={16}/></a> : <span className="button button-disabled" title="Configure the demo URL in your .env.local">External demo link — to be added <ExternalLink size={15}/></span>}<Link className="button button-secondary" href="/contact/">Discuss this project <ArrowUpRight size={16}/></Link></div></Reveal></div></section>
  <section className="section project-showcase"><div className="container"><Reveal><div className="project-showcase-visual"><ProjectVisual type={venture.visualType} large /><div className="showcase-image-note"><ImageIcon size={17}/><div><strong>Project imagery / media slot</strong><span>Replace this concept illustration with approved screenshots, stills or a video poster.</span></div></div></div></Reveal></div></section>
  <section className="section section-tight"><div className="container"><div className="detail-grid"><Reveal><span className="eyebrow">Project overview</span><h2>From an important challenge to <span className="accent-text">a practical direction.</span></h2><p className="body-lede">{venture.summary}</p><div className="project-bullet-list">{venture.bullets.map(v=><div key={v}><Check size={17}/>{v}</div>)}</div></Reveal><div className="detail-cards"><Reveal><article><span className="tiny-label">01 / THE CHALLENGE</span><h3>Why it matters</h3><p>{venture.challenge}</p></article></Reveal><Reveal delay={.08}><article><span className="tiny-label">02 / THE APPROACH</span><h3>How we explore it</h3><p>{venture.approach}</p></article></Reveal><Reveal delay={.16}><article><span className="tiny-label">03 / INTENDED VALUE</span><h3>What we aim to improve</h3><p>{venture.value}</p></article></Reveal></div></div></div></section>
  <section className="section"><div className="container"><Reveal><div className="demo-panel"><div><span className="eyebrow">External product experience</span><h2>Explore the <span className="accent-text">project demo.</span></h2><p>The live demonstration is hosted separately from the NUWA Lab website. Add its URL when it is ready to share.</p></div>{venture.externalDemo ? <a href={venture.externalDemo} target="_blank" rel="noopener noreferrer" className="button button-primary">Open external demo <ExternalLink size={16}/></a> : <span className="button button-disabled" aria-disabled="true">Demo URL not configured <ExternalLink size={15}/></span>}</div></Reveal></div></section><SectionCta/></>;
}
