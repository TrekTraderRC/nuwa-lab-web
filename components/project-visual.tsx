'use client';

import Image from 'next/image';
import { useTheme } from './theme-provider';

export function ProjectVisual({
  type,
  large = false,
}: {
  type: 'ndis' | 'auslan';
  large?: boolean;
  placeholder?: boolean;
}) {
  const { theme } = useTheme();
  const base = type === 'ndis' ? 'care-operations' : 'auslan-ai';
  const src = `/visuals/${base}-${theme}.webp`;
  const alt = type === 'ndis'
    ? 'Care operations AI illustration with documentation, care plans and workflow assistance'
    : 'Auslan AI illustration with a signer and an accessible communication interface';

  return (
    <div className={`project-art project-art-image ${large ? 'project-art-large' : ''}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={large ? '(max-width: 768px) 100vw, 1200px' : '(max-width: 768px) 100vw, 600px'}
        style={{ objectFit: 'cover', objectPosition: 'center' }}
      />
    </div>
  );
}
