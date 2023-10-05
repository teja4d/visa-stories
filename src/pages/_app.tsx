import { AppProps } from 'next/app';
import { useEffect } from 'react';
import ReactAppzi from 'react-appzi';

import '../../public/global.css'
import '@/styles/globals.css';
// !STARTERCONF This is for demo purposes, remove @/styles/colors.css import immediately
import '@/styles/colors.css';


/**
 * !STARTERCONF info
 * ? `Layout` component is called in every page using `np` snippets. If you have consistent layout across all page, you can add it here too
 */

function MyApp({ Component, pageProps }: AppProps) {
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/service-worker.js')
          .then((registration) => {
            console.log('Service Worker registered with scope:', registration.scope);
          })
          .catch((error) => {
            console.error('Service Worker registration failed:', error);
          });
      }
    }
  }, []);

  useEffect(() => {
    // Accessing the document object on page load
    if (typeof document !== 'undefined') {
      ReactAppzi.initialize('9wQRx');
    }
  }, []);

  return <Component {...pageProps} />;
}

export default MyApp;
