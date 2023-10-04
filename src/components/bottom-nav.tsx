import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { BiQuestionMark, BiTask } from 'react-icons/bi';
import { BsPlusLg, BsPlusSquare } from 'react-icons/bs';
import { HiHome } from 'react-icons/hi';

import useScrollNav from '@/hooks/useScrollNav';
import { AiOutlinePlusSquare } from 'react-icons/ai';

function BottomNavBar() {
  const router = useRouter();
  const [_, showBottomNav] = useScrollNav();
  const [activeButton, setActiveButton] = useState('');

  const handleSubmitForm = () => {
    setActiveButton('post')
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    router.push(
      {
        pathname: '/f1visa/submit-visa-experience',
        query: {
          ...router.query,
          search: true,
        },
      },
      undefined,
      { shallow: true }
    );
  };

  const handleHome = () => {
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    //scroll to top
    window.scrollTo(0, 0);
    router.push(
      {
        pathname: '/f1visa',
        query: {},
      },
      undefined,
      { shallow: false }
    );
  };

  const handleButtonClick = (buttonName: string) => {
    setActiveButton(buttonName);
  };

  const handleCheckList = () => {
    setActiveButton('list')
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    router.push(
      {
        pathname: '/f1visa/documents',
        query: {},
      },
      undefined,
      { shallow: false }
    );
  };

  const handleCommonQuestions = () => {
    setActiveButton('questions')
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    router.push(
      {
        pathname: '/f1visa/commonquestions',
        query: {},
      },
      undefined,
      { shallow: false }
    );
  };

  const getButtonStyle = (buttonName: string) => {
    return activeButton === buttonName
      ? 'bg-sky-700 border-sky-700 text-white'
      : 'text-gray-200';
  };

  useEffect(() => {
    if (router.pathname === '/f1visa') {
      setActiveButton('home');
    }
    if (router.pathname === '/f1visa/submit-visa-experience') {
      setActiveButton('post');
    }
    if (router.pathname === '/f1visa/documents') {
      setActiveButton('list');
    }
    if (router.pathname === '/f1visa/commonquestions') {
      setActiveButton('questions');
    }
  }, [router.pathname]);



  return (
    <div
      className={`${
        !showBottomNav ? 'translate-y-full' : 'translate-y-0'
      } fixed bottom-0 left-0 z-40 h-12 w-full border-t border-gray-200 bg-sky-600 transition duration-500 ease-in-out sm:fixed lg:hidden`}
    >
      <div className='mx-auto grid h-full max-w-full grid-cols-4'>
      <button
          onClick={() => {
            handleButtonClick('home');
            handleHome();
          }}
          type='button'
          className={`group inline-flex flex-col items-center justify-center rounded-sm p-1 font-medium focus:outline-none ${getButtonStyle(
            'home'
          )}`}
        >
          <HiHome className='h-7 w-7' />
          {/* <span className='mt-1 text-xs'>Home</span> */}
        </button>
        <button
          onClick={() => {
            handleButtonClick('post');
            handleSubmitForm();
          }}
          type='button'
          className={`group inline-flex flex-col items-center justify-center rounded-sm p-1 font-medium focus:outline-none ${getButtonStyle(
            'post'
          )}`}
        >
          <BsPlusSquare className='h-6 w-6' />
          {/* <span className='mt-1 whitespace-nowrap  text-xs'>Post</span> */}
        </button>
     <button
          onClick={() => {
            handleButtonClick('list');
            handleCheckList();
          }}
          type='button'
          className={`group inline-flex flex-col items-center justify-center rounded-sm p-1 font-medium  focus:outline-none ${getButtonStyle(
            'list'
          )}`}
        >
          <BiTask className='h-7 w-7' />
          {/* <span className='mt-0.5 text-xs'>Checklist</span> */}
        </button>
        <button
          onClick={() => {
            handleButtonClick('questions');
            handleCommonQuestions();
          }}
          type='button'
          className={`group inline-flex flex-col items-center justify-center rounded-sm p-1 font-medium focus:outline-none ${getButtonStyle(
            'questions'
          )}`}
        >
          <BiQuestionMark className='h-7 w-7' />
          {/* <span className='mt-1 whitespace-nowrap  text-xs'>FAQ's</span> */}
        </button>
      </div>
    </div>
  );
}

export default BottomNavBar;
