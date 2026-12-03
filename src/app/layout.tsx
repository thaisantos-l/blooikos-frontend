import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import '@/styles/globals.scss';
import { sora } from '@/styles/fonts';
import { loadSiteCapture } from '@/lib/site/load-site.server';
import { ContentProvider } from '@/components/content/ContentProvider';
import { LiveFooter } from '@/components/content/LiveFooter';
import { FloatingWhatsApp } from '@/components/content/FloatingWhatsApp';
import { runtimeConfig } from '@/lib/site/runtime-config.server';
import { SkipLink } from '@/components/accessibility/SkipLink';
import { SiteIcon } from '@/components/layout/SiteIcon';
import { siteIconEndpoint } from '@/lib/site/site-icon';
import { loadSeo } from '@/lib/seo/load.server';
import { loadFooterSocial } from '@/lib/site/load-footer-social.server';

// Export estático com leitura fresca no build; o transporte mantém no-store.
export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await loadSeo();
  return {
    metadataBase: new URL(seo.origin),
    title: `Página não encontrada | ${seo.name}`,
    robots: { index: false, follow: false },
    icons: seo.icon ? { icon: seo.icon } : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [{ content, metadata }, social] = await Promise.all([
    loadSiteCapture(),
    loadFooterSocial(),
  ]);
  const config = runtimeConfig();
  return (
    <html lang="pt-BR" className={sora.variable}>
      <body>
        <SkipLink />
        <SiteIcon
          endpoint={siteIconEndpoint(config.contactEndpoint)}
          production={config.production}
        />
        <ContentProvider
          initialContent={content}
          metadata={metadata}
          config={config}
          initialSocial={social}
        >
          {children}
          <LiveFooter />
          <FloatingWhatsApp />
        </ContentProvider>
      </body>
    </html>
  );
}
