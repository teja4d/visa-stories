import { InterviewDataFields } from 'models/InterviewDataSchema';
import { GetStaticPaths, GetStaticProps, NextPage } from 'next';

import InterviewExperience from '@/components/interview-details-page/interview-experience-page';
import DefaultLayout from '@/components/layout/Layout';
import Seo from '@/components/Seo';

import { InterviewsListProps } from '@/pages/f1visa';

interface Props {
  details: InterviewDataFields | undefined;
  title: string;
}

const InterviewExperiencePage: NextPage<Props> = ({
  details,
  title,
}: Props) => {
  if (!details) {
    return null;
  }

  return (
    <DefaultLayout seoProps={{ title: title }}>
      <Seo title={title} />
      <InterviewExperience details={details} />
    </DefaultLayout>
  );
};

export const getStaticProps: GetStaticProps<Props> = async (context) => {
  const experienceId = context.params?.experienceId;
  const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/interviewdetails/?id=${experienceId}`;
  
  try {
    const res = await fetch(apiUrl);
    const data: InterviewDataFields = await res.json();
    
    if (!data) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        details: data,
        title:
          data.interview_details.interview_city +
          ' | ' +
          data.interview_details.university +
          ' | ' +
          data.interview_details.interview_outcome,
      },
      revalidate: 60 * 60,
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      notFound: true,
    };
  }
};

export const getStaticPaths: GetStaticPaths = async () => {
  const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/interviewslist`;

  try {
    const res = await fetch(apiUrl);
    const data: InterviewsListProps[] = await res.json();

    if (data) {
      const paths = data.map((x) => ({
        params: {
          experienceId: x.id.toString(),
          consulate: x.interview_details.interview_city,
          university: x.interview_details.university,
        },
      }));
      return {
        paths,
        fallback: true,
      };
    }
    
    return {
      paths: [],
      fallback: true,
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      paths: [],
      fallback: true,
    };
  }
};

export default InterviewExperiencePage;
