import Image from 'next/image';
import Link from 'next/link';

import logo from '../../public/images/logo3.png';

const Navbar = () => {
  return (
    <nav className='xs:py-2 sticky top-0 z-10 w-full border-gray-200 bg-sky-400 py-2 lg:py-0'>
      <div className='mx-auto flex max-w-screen-xl  items-center justify-between p-1 sm:justify-between  lg:justify-start'>
        <Link href='#' className='mx-2 flex items-center'>
          <Image
            src={logo}
            alt='logo'
            width={300}
            className='w-max-lg mx-auto my-auto cursor-pointer'
            style={{ display: 'block' }}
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
                className='block py-2 pl-3 pr-4 text-blue-100 hover:bg-sky-500 '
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
                className='block  py-2 pl-3 pr-4 text-blue-100 hover:bg-sky-500'
              >
                F1-FAQ's
              </Link>
            </li>
            <li>
              <Link
                href='/f1visa/documents'
                className='block  py-2 pl-3 pr-4 text-blue-100 hover:bg-sky-500'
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
