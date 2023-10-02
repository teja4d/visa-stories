import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export function useNavigationBack() {
  const router = useRouter();
  const [isNavigatingBack, setIsNavigatingBack] = useState(false);
  const [backUrl, setBackUrl] = useState<string|null>(null);
  const [isShallow, setIsShallow] = useState(false);

  useEffect(() => {
    const handleRouteChangeStart = (url:string, { shallow }:{shallow:boolean}) => {
      if (shallow) {
        setIsNavigatingBack(true);
        setBackUrl(url);
        setIsShallow(shallow);
      }
    };

    const handleRouteChangeComplete = () => {
      setIsNavigatingBack(false);
      setBackUrl(null);
      setIsShallow(false);
    };

    router.events.on('routeChangeStart', handleRouteChangeStart);
    router.events.on('routeChangeComplete', handleRouteChangeComplete);

    return () => {
      router.events.off('routeChangeStart', handleRouteChangeStart);
      router.events.off('routeChangeComplete', handleRouteChangeComplete);
    };
  }, []);

  return { isNavigatingBack, backUrl, isShallow };
}
