'use client';
import Image from 'next/image';
import { FlaskConical, Package, Rocket } from 'lucide-react';
import { useState } from 'react';

type Part = 'research' | 'product' | 'ventures';
const options: Record<Part, { title: string; sub: string; description: string }> = {
  research: { title: 'Research', sub: 'Discover & validate', description: 'Scientific discovery and core technology.' },
  product: { title: 'Product', sub: 'Build & deploy', description: 'Turn research into practical products.' },
  ventures: { title: 'Ventures', sub: 'Launch & scale', description: 'Develop scalable independent ventures.' },
};
export function Orbit() {
  const [active, setActive] = useState<Part | null>(null);
  return <div className="orbit-scene nu-orbit-contrast" aria-label="NUWA Lab innovation cycle: research, product, ventures">
    <div className="orbit-halo"/>
    <svg className="orbit-geometry" viewBox="0 0 520 520" fill="none" aria-hidden="true">
      <circle cx="260" cy="260" r="213" stroke="currentColor" opacity=".21" strokeDasharray="2 9"/>
      <circle cx="260" cy="260" r="176" stroke="currentColor" opacity=".2"/>
      <circle cx="260" cy="260" r="193" stroke="currentColor" opacity=".12"/>
      <path d="M130 111C209 43 359 54 429 149" stroke="currentColor" strokeWidth="2" opacity=".56"/><path d="m418 145 11 6-2-13" stroke="currentColor" strokeWidth="2" opacity=".7"/>
      <path d="M456 310C430 389 382 432 307 461" stroke="currentColor" strokeWidth="2" opacity=".56"/><path d="m319 452-12 9 16 2" stroke="currentColor" strokeWidth="2" opacity=".7"/>
      <path d="M94 392C47 330 55 201 105 143" stroke="currentColor" strokeWidth="2" opacity=".56"/><path d="m92 149 13-6-2 14" stroke="currentColor" strokeWidth="2" opacity=".7"/>
      <circle cx="130" cy="111" r="4" fill="currentColor"/><circle cx="456" cy="310" r="4" fill="currentColor"/><circle cx="94" cy="392" r="4" fill="currentColor"/>
    </svg>
    <div className="orbit-moving orbit-moving-one"><i/></div>
    <div className="orbit-moving orbit-moving-two"><i/></div>
    <div className="orbit-hub">
      <Image
        className="hub-brand-mark hub-brand-mark-dark"
        src="/brand/nuwa-orbit-mark-dark.webp"
        alt=""
        width={360}
        height={250}
        priority
      />
      <Image
        className="hub-brand-mark hub-brand-mark-light"
        src="/brand/nuwa-orbit-mark-light.webp"
        alt=""
        width={360}
        height={250}
        priority
      />
      <strong>NUWA Lab</strong>
      <small>VENTURE STUDIO</small>
      <span className="hub-shimmer" />
    </div>
    {(Object.keys(options) as Part[]).map((key) => {
      const content = options[key];
      const Icon = key === 'research' ? FlaskConical : key === 'product' ? Package : Rocket;
      return <button key={key} type="button" className={`orbit-node orbit-${key} ${active === key ? 'is-active' : ''}`} onMouseEnter={() => setActive(key)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(key)} onBlur={() => setActive(null)} onClick={() => setActive(active === key ? null : key)} aria-label={`${content.title}: ${content.description}`} aria-pressed={active === key}><span className="node-icon"><Icon size={24} strokeWidth={1.65}/></span><span><strong>{content.title}</strong><small>{content.sub}</small></span></button>;
    })}
    <div className={`orbit-tooltip ${active ? 'is-visible' : ''}`} aria-live="polite">{active ? options[active].description : 'Research · Product · Ventures'}</div>
  </div>;
}
