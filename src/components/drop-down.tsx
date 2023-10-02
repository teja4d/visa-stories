import { useRouter } from 'next/router';
import React, {useEffect, useRef, useState } from 'react';
import {IoIosArrowDown} from 'react-icons/io'
function DropDown() {
  const [isOpen, setIsOpen] = useState(false);
  const [sortBy, setSortBy] = useState('latest');
  const dropdownButtonRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  //add new query sortby to url
  const onHandleSort = (sort: string) => {
    router.push({
      pathname: router.pathname,
      query: { ...router.query, sortby: sort },
    },
    undefined,
    { shallow: true });
  };
  
  //set button active based on query sorty by value
  useEffect(() => {
    if (router.query.sortby) {
      const sortby = router.query.sortby as string;
      setIsOpen(false);
      setSortBy(sortby);
    }
  }, [router.query.sortby]);


  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const close = () => {
      if (dropdownButtonRef?.current && !dropdownButtonRef?.current.contains(event?.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener('click', close);
    }
    return () => {
      window.removeEventListener('click', close);
    };
  }, [isOpen]);
  
  return (
    <div className='flex items-center mt-1 bg-sky-400 rounded px-2 py-0.5 ' ref={dropdownButtonRef}>
      <div className='relative inline-block text-left'>
        <div>
          <button
            type='button'
            className='group inline-flex px-1 justify-center lg:text-sm sm:text-lg text-lg font-medium text-white'
            id='menu-button'
            aria-expanded={isOpen}
            aria-haspopup='true'
            onClick={toggleMenu}
          >
            Sort
            <IoIosArrowDown className='-mr-1 ml-1 h-6 w-6 lg:h-5 lg:w-5 sm:h-6 sm:w-6 flex-shrink-0 text-white'/>
          </button>
        </div>
        <div
          className={`absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none ${
            isOpen ? '' : 'hidden'
          }`}
          role='menu'
          aria-orientation='vertical'
          aria-labelledby='menu-button'
          tabIndex={-1}
        >
          <div className='py-1' role='none'>
            <button
              className={`block w-full text-start px-4 py-2 text-sm hover:bg-slate-100 focus:text-black  ${sortBy === "latest" ? 'text-black':'text-gray-500'}`}
              role='menuitem'
              tabIndex={-1}
              id='menu-item-0'
              onClick={()=>onHandleSort("latest")}
            >
              Latest
            </button>
            <button
              className={`block  w-full text-start px-4 py-2 text-sm hover:bg-slate-100 focus:text-black  ${sortBy === "oldest" ? 'text-black':'text-gray-500'}`}
              role='menuitem'
              tabIndex={-1}
              id='menu-item-1'
              onClick={()=>onHandleSort("oldest")}
            >
              Oldest
            </button>
            {/* <Link
              href='#'
              className='block px-4 py-2 text-sm text-gray-500'
              role='menuitem'
              tabIndex={-1}
              id='menu-item-2'
            >
              Newest 
            </Link>*/}
            <button
              className={`block  w-full text-start px-4 py-2 text-sm hover:bg-slate-100 focus:text-black ${sortBy === "visaattempts" ? 'text-black':'text-gray-500'}`}
              role='menuitem'
              tabIndex={-1}
              id='menu-item-3'
              onClick={()=>onHandleSort("visaattempts")}
            >
             Visa attempts
            </button>
            {/* <a
              href='#'
              className='block px-4 py-2 text-sm text-gray-500'
              role='menuitem'
              tabIndex={-1}
              id='menu-item-4'
            >
              Attempts: High to Low
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
}
export default DropDown;
