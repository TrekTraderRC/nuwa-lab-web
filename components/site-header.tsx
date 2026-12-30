'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Brand } from './brand';
import { useTheme } from './theme-provider';
const links = [
  { href: '/ventures/', label: 'Our Ventures' },
  { href: '/#model', label: 'What We Do' },
  { href: '/about/', label: 'About NUWA' },
  { href: '/contact/', label: 'Contact' },
];
export function SiteHeader() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header"><div className="container header-inner">
    <Brand />
    <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation" id="main-nav">
      {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
    </nav>
    <div className="header-controls">
      <button type="button" className="theme-switch" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle light / dark theme">{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span></button>
      <Link href="/ventures/" className="button button-outline header-cta">Explore Projects <ArrowUpRight size={15}/></Link>
      <button type="button" className="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </div></header>;
}
