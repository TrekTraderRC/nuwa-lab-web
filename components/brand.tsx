import Link from 'next/link';
import Image from 'next/image';

/** Shared logo for header and footer. Automatically follows html[data-theme]. */
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={`brand brand-image${compact ? ' brand-image-compact' : ''}`} href="/" aria-label="NUWA Lab homepage">
      {compact ? (
        <Image src="/brand/nuwa-mark.webp" alt="" width={42} height={42} />
      ) : (
        <>
          <Image className="brand-logo brand-logo-light" src="/brand/nuwa-nav-light.webp" alt="" width={160} height={26} priority />
          <Image className="brand-logo brand-logo-dark" src="/brand/nuwa-nav-dark.webp" alt="" width={160} height={26} priority />
        </>
      )}
    </Link>
  );
}
