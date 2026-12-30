'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand } from './brand';
const links = [
  { href: '/ventures/', label: 'Our Ventures' },
  { href: '/#model', label: 'What We Do' },
  { href: '/about/', label: 'About NUWA' },
  { href: '/team/', label: 'Team' },
  { href: '/contact/', label: 'Contact' },
];
export function SiteHeader() {

  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header"><div className="container header-inner">
    <Brand />
    <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation" id="main-nav">
      {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
    </nav>
    <div className="header-controls">
      
      <Link href="/ventures/" className="button button-outline header-cta">Explore Projects <ArrowUpRight size={15}/></Link>
      <button type="button" className="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </div></header>;
}
