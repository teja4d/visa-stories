import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface ScrollMemory {
  [key: string]: number;
}

function useScrollMemory() {
  const router = useRouter();
  const [scrollMemory, setScrollMemory] = useState<ScrollMemory>({});

  useEffect(() => {
    const handleRouteChangeStart = () => {
      setScrollMemory({
        ...scrollMemory,
        [router.asPath]: window.scrollY,
      });
    };

    const handleRouteChangeComplete = () => {
      const { asPath } = router;
      const previousScrollY = scrollMemory[asPath] || 0;
      window.scrollTo(0, previousScrollY);
    };

    router.events.on('routeChangeStart', handleRouteChangeStart);
    router.events.on('routeChangeComplete', handleRouteChangeComplete);

    return () => {
      router.events.off('routeChangeStart', handleRouteChangeStart);
      router.events.off('routeChangeComplete', handleRouteChangeComplete);
    };
  }, [router, scrollMemory]);

  return scrollMemory;
}

export default useScrollMemory;
