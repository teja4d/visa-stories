import { GetStaticProps, NextPage } from 'next';

import { VisaDocuments } from '@/lib/InterviewsdataTypes';

import CheckList from '@/components/checklist';
import DefaultLayout from '@/components/layout/Layout';
import MainScreen from '@/components/layout/MainScreen';

interface Props {
  details:VisaDocuments[]
}

const Documents: NextPage<Props> = ({details}) => {
  return (
    <>
      <DefaultLayout
      seoProps={{title:"f1 visa documents"}}
      >
        <MainScreen
          leftSideChildren={<></>}
          rightSideChildren={<></>}
          centerSideChildren={<CheckList
          details={details} />}
          noLeftSideChildren
          noRightSideChildren
        />
      </DefaultLayout>
    </>
  );
};

export const getStaticProps: GetStaticProps = async (ctx) => {
  //read json file from lib folder
  const json = await import('@/lib/documents.json');
  const data = json.default;
  return {
    props: {
      details:data,
    },
  };
};

export default Documents;
