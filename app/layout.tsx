import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: { default: 'NUWA Lab — Research to Commercial Value', template: '%s | NUWA Lab' },
  description: 'NUWA Lab is a research-driven venture studio translating scientific innovation into practical products, AI solutions and scalable technology ventures.',
  openGraph: { type: 'website', title: 'NUWA Lab', description: 'From research to innovation. From innovation to commercial value.' },
};
export const viewport: Viewport = { themeColor: '#130c24', width: 'device-width', initialScale: 1 };

const themeBoot = `(function(){try{var t=localStorage.getItem('nuwa-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AU" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBoot }} /></head><body>
    <ThemeProvider><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></ThemeProvider>
  </body></html>;
}
