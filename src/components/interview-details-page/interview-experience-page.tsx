import { InterviewDataFields } from 'models/InterviewDataSchema';
import { useRouter } from 'next/router';
import { FC, useEffect } from 'react';
import { IoArrowBackOutline } from 'react-icons/io5';

import PostCard from '@/components/post-card/post-card';

interface Props {
  details: InterviewDataFields;
}

const InterviewExperience: FC<Props> = ({ details }: Props) => {
  const router = useRouter();

  const handleBack = () => {
    //vibrate
    if (window.navigator.vibrate) {
      window.navigator.vibrate(5);
    }
    router.back();
  };
  //scroll page to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-7xl mx-auto bg-white py-2 px-1 rounded">
          <div className='px-3'>
          <button
            onClick={handleBack}
            className='mx-1 hover:bg-primary-400 hover:text-white flex text-sky-700 rounded bg-sky-200 p-1 '
          >
           <IoArrowBackOutline className='text-xl pt-1' />
          <p className='mx-1'>Back</p>
          </button>
          </div>
          <PostCard fullpage details={details} handleLikeAndComment={()=>{console.log('clicked')}}>
            <></>
          </PostCard>
    </div>
    
  );
};

export default InterviewExperience;
