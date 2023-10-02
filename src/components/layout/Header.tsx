import * as React from 'react';

import useScrollNav from '@/hooks/useScrollNav';

import Navbar from '@/components/navbar';

export default function Header() {
  //const [showNav,_]= useScrollNav();
  const showNav = true;
  return (
    <header className={`${
      !showNav ? '-translate-y-full' : 'translate-y-0'
    } transition duration-500 ease-in-out sticky top-0 z-50 bg-white`}>
      <Navbar />
    </header>
  );
}
