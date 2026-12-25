import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;900&family=Space+Grotesk:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="bg-[#0a0a0c] text-[#f4f4f7] antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
