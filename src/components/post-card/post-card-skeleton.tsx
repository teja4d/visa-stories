import React from 'react';

function PostCardSkeleton() {
  return (
    <div className='mt-2 xs:border-0 xs:p-3 animate-pulse rounded border-0 border-gray-300 bg-white p-3 pt-6 lg:border lg:px-6 lg:pt-4'>
      <div className='flex justify-between'>
        <div className='flex items-center'>
          <div className='ml-2'>
          <div className='mt flex text-sm text-gray-500'>
              <span className='h-5 w-48 rounded-sm bg-gray-200 pb-0.5'></span>
              <p className='mx-2 text-xs leading-6 lg:text-sm '>
                <span className='h-2 w-40 rounded bg-gray-200'></span>
              </p>
            </div>
            <span className='h-4 w-12 rounded bg-gray-200'></span>
            <div className='xs:font-bold font-bold sm:text-sm lg:text-lg lg:font-medium'>
              <span className='h-4 w-40 rounded bg-gray-200'></span>
            </div>
            <div className='mt-2 flex text-sm text-gray-500'>
              <span className='h-3 w-5 rounded bg-gray-200 pb-0.5'></span>
              <p className='mx-2 text-xs leading-6 lg:text-sm '>
                <span className='h-3 w-20 rounded bg-gray-200'></span>
              </p>
              <span className='ml-1 h-3 w-5 rounded bg-gray-200 pb-0.5'></span>
              <p className='mx-1 max-w-md text-xs leading-6 lg:text-sm'>
                <span className='h-3 w-20 rounded bg-gray-200'></span>
              </p>
            </div>
          </div>
        </div>
        <span className='xs:px-2 inline-block h-full rounded-xl bg-gray-200 px-2 py-0.5 text-xs font-medium uppercase tracking-wider text-gray-500 sm:text-xs lg:px-4 lg:py-1 lg:text-sm'>
          <span className='h-8 w-12 rounded bg-gray-200'></span>
        </span>
      </div>
      <hr className='my-2' />
      <div className='px-2'>
        <div className='h-40 w-full rounded bg-gray-200'></div>
      </div>
      <hr className='my-2' />
      <div className='mt-2 px-2 text-sm leading-normal text-gray-800 md:leading-relaxed'>
        <div className='h-20 w-full rounded bg-gray-200'></div>
      </div>
      {/* <div className='mt-3 flex items-center px-2 text-xs text-gray-500'>
        <span className='h-4 w-4 rounded bg-gray-200'></span>
        <span className='h-4 w-4 rounded bg-gray-200'></span>
        <span className='ml-1 h-4 w-16 rounded bg-gray-200'></span>
      </div> */}
      {/* <hr className='my-2' />
      <div className='flex justify-between text-gray-500 md:space-x-4 '>
        <a
          href='#'
          className='flex items-center space-x-2 rounded-xl p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'
        >
          <span className='h-6 w-6 rounded bg-gray-200 pb-1'></span>
          <p className='text-sm'>Like</p>
        </a>
        <a
          href='#'
          className='flex items-center space-x-2 rounded-xl p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'
        >
          <span className='h-5 w-5 rounded bg-gray-200'></span>
          <p className='text-sm'>Comment</p>
        </a>
        <a
          href='#'
          className='flex items-center space-x-2 rounded-xl p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'
        >
          <span className='h-5 w-5 rounded bg-gray-200'></span>
          <p className='text-sm'>Share</p>
        </a>
      </div> */}
    </div>
  );
}

export default PostCardSkeleton;
