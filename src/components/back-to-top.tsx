import React, { useEffect, useState } from 'react';
import { BsArrowUpCircle } from 'react-icons/bs';

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.pageYOffset;
      setIsVisible(scrollPosition > window.innerHeight / 2);
    }

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    //vibration
    if (window.navigator.vibrate) {
      window.navigator.vibrate(8);
    }
    }

  return (
    <button
      className={`fixed bottom-20 lg:hidden right-10 z-50  text-white ${
        isVisible ? "block" : "hidden"
      }`}
      onClick={scrollToTop}
    >
      <BsArrowUpCircle className='text-sky-500' size={50}/>
    </button>
  );
}

export default BackToTop;
