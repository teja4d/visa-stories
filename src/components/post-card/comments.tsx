import { useState } from 'react';

function LinkedInComment() {
  const [likes, setLikes] = useState(0);
  const [showReplies, setShowReplies] = useState(false);
  
  const toggleReplies = () => {
    setShowReplies(!showReplies);
  };

  const handleLike = () => {
    setLikes((likes) => likes + 1);
  };

  return (
    <div className='mx-2 my-2'>
       <CommentReply/>
      <div className='flex'>
        {/* <img
          className="h-10 w-10 rounded-full mr-4"
          src="https://via.placeholder.com/150"
          alt="Profile"
        /> */}
        <div className='flex-grow'>
          {/* <div className="flex items-center mb-2">
            <h3 className="text-base font-medium mr-2">John Doe</h3>
            <p className="text-gray-400 text-sm">2h ago</p>
          </div> */}
          <p className='rounded-lg bg-gray-100 p-4 text-sm text-gray-700'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <div className='mt-2 flex items-center justify-between'>
            <div className='flex items-center'>
              <button onClick={handleLike} className='flex items-center space-x-2 rounded-full p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'>
                <svg
                  stroke='currentColor'
                  fill='gray'
                  stroke-width='0'
                  viewBox='0 0 24 24'
                  height='14'
                  width='14'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path d='M20,8h-5.612l1.123-3.367c0.202-0.608,0.1-1.282-0.275-1.802S14.253,2,13.612,2H12c-0.297,0-0.578,0.132-0.769,0.36 L6.531,8H4c-1.103,0-2,0.897-2,2v9c0,1.103,0.897,2,2,2h3h10.307c0.829,0,1.581-0.521,1.873-1.298l2.757-7.351 C21.979,12.239,22,12.12,22,12v-2C22,8.897,21.103,8,20,8z M4,10h2v9H4V10z M20,11.819L17.307,19H8V9.362L12.468,4l1.146,0 l-1.562,4.683c-0.103,0.305-0.051,0.64,0.137,0.901C12.377,9.846,12.679,10,13,10h7V11.819z'></path>
                </svg>
              </button>
              <small className='text-gray-500'>{likes}</small>
              {/* //add vertical line */}

              <button
                className='ml-4 text-sm text-gray-500 hover:text-gray-700 focus:outline-none'
                onClick={toggleReplies}
              >
                <small className='hover:underline'>
                  {' '}
                  {showReplies ? 'Hide ' : 'Show '}
                  {5} replies
                </small>
              </button>
            </div>
            <button onClick={toggleReplies} className='text-sm text-gray-500 hover:text-gray-700 focus:outline-none'>
              Reply
            </button>
          </div>
          {showReplies && (
            <div className='mt-4 ml-6'>
              <CommentReply/>
              <p className='mb-2 rounded-lg bg-gray-100 p-4 text-sm text-gray-700'>
                <span className='mr-2 font-medium'>Jane Doe:</span> Ut enim ad
                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat.
              </p>
              <p className='mb-2 rounded-lg bg-gray-100 p-4 text-sm text-gray-700'>
                <span className='mr-2 font-medium'>Bob Smith:</span> Duis aute
                irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const CommentReply = () => {
  return (
    <form className='flex flex-col my-2 rounded-lg bg-gray-50 p-4'>
      <textarea
        className='w-full border-gray-300 flex-grow rounded-md px-2 focus:outline-none focus:ring-0.5 focus:ring-sky-500'
        rows={2}
        placeholder='Write a reply...'
      />
      <button
        className='mt-2 rounded-md bg-sky-500 py-1 px-4 text-white hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500  ml-auto'
        type='submit'
      >
        Post
      </button>
    </form>
  );
};
export default LinkedInComment;
