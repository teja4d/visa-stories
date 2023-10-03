import {
  InterviewDataFields,
  InterviewDataModel,
} from 'models/InterviewDataSchema';
import { GetStaticPaths, GetStaticProps, NextPage } from 'next';

import connectDB from '@/database/db';

import InterviewExperience from '@/components/interview-details-page/interview-experience-page';
import DefaultLayout from '@/components/layout/Layout';
import Seo from '@/components/Seo';
import fetchInterviewDataWithPagination from '@/utilities/intervieslistHelperFunction';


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

  try {
    connectDB();
    const data: InterviewDataFields | null = await InterviewDataModel.findOne({
      _id: experienceId,
    });
    if (!data) {
      return {
        notFound: true,
      };
    }
    return {
      props: {
        details: JSON.parse(JSON.stringify(data)),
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

  try {
    connectDB();
    const dataRes = await fetchInterviewDataWithPagination('0', 10);
    const data:InterviewDataFields[] = JSON.parse(JSON.stringify(dataRes));

    if (data) {
      const paths = data.map((x) => ({
        params: {
          experienceId: x._id.toString(),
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
