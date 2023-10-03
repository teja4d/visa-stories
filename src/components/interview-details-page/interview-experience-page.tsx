import { InterviewDataFields } from 'models/interviewDataSchema';
import { useRouter } from 'next/router';
import { FC, useEffect } from 'react';
import { IoArrowBackOutline } from 'react-icons/io5';

import Button from '@/components/buttons/Button';
import MainScreen from '@/components/layout/MainScreen';
import LinkedInComment from '@/components/post-card/comments';
import PostCard from '@/components/post-card/post-card';


interface Props {
  details: InterviewDataFields;
}

const InterviewExperience: FC<Props> = ({ details }: Props) => {
  const router = useRouter();

  const handleBack = () => {
    //vibrate
    if (navigator.vibrate) {
      navigator.vibrate(5);
    }
    router.back();
  };
  //scroll page to top
useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MainScreen
      centerSideChildren={
        <>
          <Button
            onClick={handleBack}
            
            leftIcon={IoArrowBackOutline}
            className='my-2 ml-2 border p-2 text-white border-sky-300 bg-sky-500 sm:ml-2 lg:ml-0 hover:bg-sky-400'
            variant='light'
            leftIconClassName='text-white'
          >
            Back
          </Button>
          <PostCard details={details}>
            <LinkedInComment />
          </PostCard>
        </>
      }
      leftSideChildren={<></>}
      rightSideChildren={<></>}
    />
  );
};

export default InterviewExperience;
