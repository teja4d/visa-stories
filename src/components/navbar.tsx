import Image from 'next/image';
import Link from 'next/link';

import logo from '../../public/images/logo3.png'

const Navbar = () => {

  return (
    <nav className="border-gray-200 bg-sky-400 w-full sticky top-0 py-2 lg:py-0 xs:py-2 z-10">
      <div className='mx-auto flex max-w-screen-xl  items-center lg:justify-start sm:justify-between justify-between  p-1'>
        <Link href='#' className='flex items-center mx-2'>
          <Image
            src={logo}
            alt='logo'
            width={ 600}
            className='cursor-pointer w-full w-max-lg'
          />
        </Link>
        <div
          className='hidden w-full items-center justify-center md:order-1 md:flex md:w-auto'
          id='mobile-menu-language-select'
        >
          <ul className='ml-10 flex flex-col rounded-lg border border-gray-100 p-4 font-medium md:flex-row md:space-x-8 md:border-0 md:p-0'>
            <li>
              <Link
                href='/f1visa'
                className='block py-2 pl-3 pr-4 rounded text-blue-100 hover:bg-sky-700'
              >
                Home
              </Link>
            </li>
            {/* <li>
              <Link
                href='/f1visa'
                className='block  py-2 pl-3 pr-4 rounded text-blue-100 hover:bg-sky-700'
              >
                F1-Visa
              </Link>
            </li> */}
            <li>
            <Link
                href='/f1visa/commonquestions'
                className='block  py-2 pl-3 pr-4 rounded text-blue-100 hover:bg-sky-700'
              >
              F1-FAQ's
              </Link>
            </li>
            <li>
            <Link
                href='/f1visa/documents'
                className='block  py-2 pl-3 pr-4 rounded text-blue-100 hover:bg-sky-700'
              >
               F1-Checklist
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
