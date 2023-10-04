import { Analytics } from '@vercel/analytics/react';
import * as React from 'react';

import BackToTop from '@/components/back-to-top';
import BottomNavBar from '@/components/bottom-nav';
import Header from '@/components/layout/Header';
import Seo, { SeoProps } from '@/components/Seo';

type DefaultLayoutProps = {
  children: React.ReactNode;
  seoProps?:SeoProps
};

export default function DefaultLayout({
  children,
  seoProps
}: DefaultLayoutProps) {
  return (
    <div className='mx-auto'>
    <Seo {...seoProps}/>
      <Header/>
      <Analytics />
      {children}
      <footer>
        <BackToTop/>
        <BottomNavBar />
      </footer>
    </div>
  );
}
