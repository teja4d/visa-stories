import { Head, Html, Main, NextScript } from 'next/document';
export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <link
          rel='preload'
          href='/fonts/inter-var-latin.woff2'
          as='font'
          type='font/woff2'
          crossOrigin='anonymous'
        />
         <link rel="manifest" href="/public/manifest.json" />
         <link rel="apple-touch-icon" href="/public/ios/60.png"></link>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
