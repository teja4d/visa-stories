import {
  InterviewDataFields,
  InterviewDetailsFields,
} from 'models/InterviewDataSchema';
import { Types } from 'mongoose';
import React, { ReactElement, useState } from 'react';
import { AiTwotoneLike } from 'react-icons/ai';
import { BiCalendar } from 'react-icons/bi';
import { FaHandsHelping } from 'react-icons/fa';
import { FiShare2 } from 'react-icons/fi';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';

import Conversation from '@/components/interview-details-page/conversation';
import Scorecard from '@/components/interview-details-page/score-card';
import ToastNotification from '@/components/toast-notification';
import Stamps from '@/elements/stamps/stamps';

type Props = {
  details: InterviewDataFields;
  children?: ReactElement;
  handleLikeAndComment:(id:Types.ObjectId) => void;
};

function PostCard({ details, children,handleLikeAndComment }: Props) {
  const {
    interview_details,
    job_details,
    education_details,
    exam_details,
    conversations,
    _id,
  } = details;

  const [isLiked, setIsLiked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleShare = async (details: InterviewDetailsFields) => {
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    const shareData = {
      title:
        details.university +
        '|' +
        details.interview_city +
        '|' +
        details.interview_outcome,
      text: 'Hey ! Check this F1 visa experince',
      url:
        window.location.href +
        `/${details.interview_city}/${details.university}/${_id}`,
    };

    // try {
    //   const shareData = {
    //     title: details.university + "|" + details.interview_city + "|" + details.interview_outcome,
    //     text: "Hey ! Check this F1 visa experince",
    //     url: window.location.href + `/${details.interview_city}/${details.university}/${id}`,
    //   };
    //   if(navigator.share){
    //     await navigator.share(shareData);
    //   }
    //   else{
    //     //copy url to clip board
    //     await navigator.clipboard.writeText(shareData.url);
    //     setIsCopied(true);
    //   }
    // } catch (error) {
    //   //console.error(error);
    // }
    if (!navigator.clipboard) {
      const textarea = document.createElement('textarea');
      textarea.value = shareData.url;
      document.body.appendChild(textarea);
      textarea.select();
      document.body.removeChild(textarea);
      setIsCopied(true);
      return;
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setIsCopied(true);
    } catch (error) {
      console.error(error);
    }
  };

  //add vibration if supported
  const handleLike = async () => {
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
    //call likeandcommentapi and pass body
    handleLikeAndComment(_id)
    setIsLiked(!isLiked);
  };

  return (
    <div className='post-card  xs:border-0 xs:p-3 rounded border-0 border-gray-300 bg-white p-3 pt-6 lg:border lg:px-6 lg:pt-4'>
      <div className='flex justify-between'>
        <div className='flex items-center'>
          <div className='ml-2'>
            <div className='xs:font-bold font-bold sm:text-sm lg:text-lg lg:font-medium'>
              <span className=''>{interview_details?.university}</span>
            </div>
            <div className='mt-2 flex text-sm text-gray-500'>
              <BiCalendar className='h-5 w-5' />
              <p className='mx-2 text-sm leading-6 lg:text-sm '>
                {
                  new Date(interview_details?.interview_date)
                    .toISOString()
                    .split('T')[0]
                }{' '}
              </p>
              <HiOutlineBuildingOffice2 className='ml-1 h-5 w-5 ' />
              <p className='mx-1 max-w-md text-sm leading-6 lg:text-sm'>
                {interview_details?.interview_city === '0'
                  ? 'Others'
                  : interview_details?.interview_city}
              </p>
            </div>
          </div>
        </div>
        {/* <span
          className={`xs:px-2 inline-block h-full rounded px-2 py-0.5 text-sm font-medium uppercase tracking-wider sm:text-sm lg:px-4 lg:py-1 lg:text-sm ${
            interview_details?.interview_outcome === 'Approved'
              ? 'bg-green-100  text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {interview_details?.interview_outcome}
        </span> */}
        <Stamps type={interview_details?.interview_outcome === 'Approved' ? 'approved' : 'rejected'}/>
      </div>
      <hr className='my-2' />
      <div className='px-2'>
        <Scorecard
          examDetails={exam_details}
          jobDetails={job_details}
          graduateDetails={education_details}
          visa_attempts={+interview_details.visa_attempt_number}
        />
      </div>
      <hr className='my-2' />
      <div className='mt-2 px-2 text-sm leading-normal text-gray-800 md:leading-relaxed'>
        <Conversation conversation={conversations} />
      </div>
      {/* <div className='mt-3 flex items-center px-2 text-xs text-gray-500'>
        <AiTwotoneLike className='h-4 w-4' color='#0E86D4' />
        <FaHandsHelping className='h-4 w-4' color='green' />
        <span className='ml-1'>47 • 26 comments</span>
      </div> */}
      {/* <hr className='my-2' />
      <div className='flex justify-between text-gray-500 md:space-x-4 '>
        <button
          className='flex items-center space-x-2 rounded p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'
          onClick={handleLike}
        >
          <AiTwotoneLike
            className={`h-6 w-6  pb-1 ${isLiked ? 'text-blue-500' : ''}`}
          />
          <p className='text-lg sm:text-lg lg:text-sm'>
            Like{isLiked ? 'd' : ''}
          </p>
        </button> */}
        {/* <Link
          href={`/f1experience/${interview_details.interview_city}/${interview_details.university}/${id}`}
          className='flex items-center space-x-2 rounded p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'
        >
          <BiCommentDetail className='h-6 w-6 p-0.5' />
          <p className='text-lg lg:text-sm sm:text-lg'>Comment</p>
        </Link> */}
        {/* <button
          onClick={() => handleShare(details.interview_details)}
          className='flex items-center space-x-2 rounded p-1 px-2 font-medium transition duration-200 hover:bg-gray-200 focus:outline-none'
        >
          <FiShare2 className='h-6 w-6 p-0.5' />
          <p className='text-lg sm:text-lg lg:text-sm'>Share</p>
        </button>
      </div> */}
      {isCopied && (
        <ToastNotification
          variant='success'
          message='Link copied to clipboard'
          onClose={() => setIsCopied(!isCopied)}
        />
      )}
      {children}
    </div>
  );
}

export default PostCard;
