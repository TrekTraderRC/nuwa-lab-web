import Link from 'next/link';
import { Brand } from './brand';
import { ArrowUpRight } from 'lucide-react';
export function SiteFooter() {
  return <footer className="site-footer"><div className="container"><div className="footer-grid">
    <div className="footer-identity"><Brand /><p>Research is our foundation. Real-world impact is our direction.</p></div>
    <div className="footer-column"><strong>Explore</strong><Link href="/ventures/">Our ventures</Link><Link href="/#model">What we do</Link><Link href="/team/">Meet Our Team</Link><Link href="/research/">Research</Link><Link href="/about/">About NUWA</Link></div>
    <div className="footer-column"><strong>Projects</strong><Link href="/ventures/ndis-ai/">Care Operations AI</Link><Link href="/ventures/auslan-ai/">Auslan AI</Link></div>
    <div className="footer-column"><strong>Connect</strong><Link href="/contact/">Contact <ArrowUpRight size={13}/></Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} NUWA Lab. All rights reserved.</span><span>Research → Innovation → Commercial Value</span></div></div></footer>;
}
