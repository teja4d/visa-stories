import React, { ReactNode, useEffect } from 'react';
import { BiFilter } from 'react-icons/bi';
import { MdClose } from 'react-icons/md';

type Props = {
  children?:ReactNode;
  show:boolean;
  handleClose:()=>void;
}

function BottomDrawer({children,show,handleClose}:Props) {
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (e.target instanceof HTMLElement) {
        if (e.target.dataset.drawerHide) {
          handleClose();
        }
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [handleClose]);
  
  return (
    <>
      {show && (
        <div
          className="fixed top-0 left-0 w-screen h-screen bg-black opacity-50 z-40"
          onClick={handleClose}
        />
      )}
      <div
        id='drawer-bottom-example'
        className={`${
          show ? 'sticky' : 'hidden'
        } lg:hidden bottom-0 rounded-t-xl border-gray-200 left-0 right-0 z-50 w-full transform-none overflow-y-auto bg-white px-6 pt-6 transition-transform`}
        tabIndex={-1}
        aria-labelledby='drawer-bottom-label'
      >
        <div className="flex items-center">
      <span className="text-3xl text-sky-400">
        <BiFilter />
      </span>
         <span className='mx-2 text-lg text-sky-400'>Filters</span>
       </div>
        <button
          onClick={handleClose}
          type='button'
          data-drawer-hide='drawer-bottom-example'
          aria-controls='drawer-bottom-example'
          className='absolute right-6 z-50 top-6 inline-flex items-center rounded-sm bg-transparent p-0.5 text-sm bg-gray-200  text-gray-900 hover:bg-gray-300'
        >
          <MdClose className="w-7 h-7 text-sky-400"/>
          <span className='sr-only'>Close menu</span>
        </button>
        <div className='mt-2'>
          {children}
        </div>
      </div>
    </>
  );
}

export default BottomDrawer;