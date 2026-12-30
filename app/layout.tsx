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
export const viewport: Viewport = { themeColor: '#fff6f3', width: 'device-width', initialScale: 1 };

const themeBoot = "document.documentElement.dataset.theme = 'light';";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AU" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBoot }} /></head><body>
    <ThemeProvider><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></ThemeProvider>
  </body></html>;
}
