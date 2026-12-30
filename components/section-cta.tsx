import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './reveal';
export function SectionCta() { return <section className="section cta-section"><div className="container"><Reveal><div className="cta-panel"><div><span className="eyebrow">Collaborate with NUWA Lab</span><h2>Ideas move further <span className="accent-text">together.</span></h2><p>Exploring a practical AI use case, research collaboration or venture opportunity? We welcome conversations about problems worth solving.</p></div><Link href="/contact/" className="button button-primary">Get in touch <ArrowUpRight size={17}/></Link></div></Reveal></div></section>; }
