import { GetStaticProps, NextPage } from 'next';
import dynamic from 'next/dynamic';

import DefaultLayout from '@/components/layout/Layout';
import MainScreen from '@/components/layout/MainScreen';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface Props {}

const VisaExperienceForm = dynamic(
  () => import('@/components/visa-experience-form/visa-experinece-form'),
  {
    ssr: false,
  }
);
const SubmitVisaExperience: NextPage<Props> = () => {
  const handleSubmit = () => {
    //console.log('submit');
  };
  return (
    <DefaultLayout>
      <MainScreen
        leftSideChildren={<></>}
        //centerSideChildren={<VisaExperienceForm handleSubmit={handleSubmit}/>}
        centerSideChildren={<div className='bg-sky-100 text-lg border-sky-400 rounded p-4 m-4 '>
          <h3 className='text-center'>Thankyou!😀</h3>
          We're thrilled to be collecting visa experiences from students like you very soon! 🎉 Share your F1 visa interview experience and be a guiding light for others on their journey. Explore the treasure trove of existing experiences for valuable insights and insider tips. Together, let's empower and inspire each other! Thank you for your unwavering support! 
          </div>}
        rightSideChildren={<></>}
      />
    </DefaultLayout>
  );
};

export const getStaticProps: GetStaticProps = async (ctx) => {
  return {
    props: {},
  };
};

export default SubmitVisaExperience;
