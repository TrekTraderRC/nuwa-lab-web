import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Venture } from '@/lib/content';
import { ProjectVisual } from './project-visual';
import { Reveal } from './reveal';
export function VentureCard({ venture, index }: { venture: Venture; index: number }) {
  return <Reveal delay={index * 0.12}><article className="venture-card"><div className="venture-top"><span>VENTURE / {venture.number}</span><span className="small-pill">{venture.sector}</span></div>
    <ProjectVisual type={venture.visualType} />
    <div className="venture-copy"><span className="tiny-label">{venture.eyebrow}</span><h3>{venture.headline}</h3><p>{venture.intro}</p><Link className="inline-link" href={`/ventures/${venture.slug}/`}>Explore project <ArrowUpRight size={17}/></Link></div>
  </article></Reveal>;
}
