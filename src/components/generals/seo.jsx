import Head from 'next/head';
import { SITE_CONFIG } from '../../constants/site.js';

export function SEO({
  title = SITE_CONFIG.name,
  description = SITE_CONFIG.description,
  ogImage = '/favicon.svg'
}) {
  const fullTitle = title === SITE_CONFIG.name ? title : `${title} | ${SITE_CONFIG.name}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="theme-color" content="#0a0a0c" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    </Head>
  );
}
