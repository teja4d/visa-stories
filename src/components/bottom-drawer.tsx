import React, { ReactNode, useEffect } from 'react';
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
        } lg:hidden bottom-0 border-2 rounded-2xl border-gray-200 left-0 right-0 z-50 w-full transform-none overflow-y-auto bg-white p-6 pt-8 transition-transform`}
        tabIndex={-1}
        aria-labelledby='drawer-bottom-label'
      >
        <h3 className='mx-2'>Filters</h3>
        <button
          onClick={handleClose}
          type='button'
          data-drawer-hide='drawer-bottom-example'
          aria-controls='drawer-bottom-example'
          className='absolute right-6 z-50 top-6 inline-flex items-center rounded-sm bg-transparent p-0.5 text-sm bg-gray-200  text-gray-900 hover:bg-gray-300'
        >
          <MdClose className="w-8 h-8 text-gray-500"/>
          <span className='sr-only'>Close menu</span>
        </button>
        {children}
      </div>
    </>
  );
}

export default BottomDrawer;