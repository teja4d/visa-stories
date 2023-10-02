import { useEffect, useRef, useState } from 'react';

import useMobile from '@/hooks/useMobile';

const useScrollNav = () => {
  const prevScrollPos = useRef(0);
  const [showNav, setShowNav] = useState(true);
  const [showBottomNav, setShowBottomNav] = useState(true);
  const isMobile = useMobile();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const navbarHeight = document.querySelector('header')?.offsetHeight ?? 0;
      const bottomNavHeight = document.querySelector('.bottom-nav')?.offsetHeight ?? 0;

      // Top navbar
      setShowNav(currentScrollPos < navbarHeight || currentScrollPos < prevScrollPos.current);

      // Bottom navbar
      if (currentScrollPos > prevScrollPos.current) {
        setShowBottomNav(false);
      } else if (currentScrollPos < prevScrollPos.current - bottomNavHeight) {
        setShowBottomNav(true);
      }

      prevScrollPos.current = currentScrollPos;
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return [isMobile ? showNav : true, isMobile ? showBottomNav : true];
};

export default useScrollNav;
