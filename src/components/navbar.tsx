import Image from 'next/image';
import Link from 'next/link';

import logo from '../../public/images/logo3.png';

const Navbar = () => {
  return (
    <nav className='xs:py-2 sticky top-0 z-10 w-full border-gray-200 bg-sky-400 py-2 lg:py-0'>
      <div className='mx-auto flex max-w-screen-xl  items-center justify-between sm:justify-between  lg:justify-start'>
        <Link href='#' className='p-1 flex items-center'>
          <Image
            src={logo}
            alt='logo'
            width={300}
            className='w-max-lg mx-auto my-auto cursor-pointer'
            style={{ display: 'block' }}
          />
        </Link>
        <div
          className='hidden w-full items-center justify-center lg:order-1 lg:flex lg:w-auto'
          id='mobile-menu-language-select'
        >
          <ul className='ml-10 flex flex-col rounded-lg border border-gray-100 font-medium md:flex-row md:space-x-8 md:border-0 md:p-0'>
            <li>
              <Link
                href='/f1visa'
                className='block text-blue-100 hover:underline hover:text-white'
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
                href='/f1visa/documents'
                className='block text-blue-100 hover:underline hover:text-white'
              >
                Checklist
              </Link>
            </li>
            <li>
              <Link
                href='/f1visa/commonquestions'
                className='block text-blue-100 hover:underline hover:text-white active:underline'
              >
                FAQ's
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
