import { GetStaticProps,NextPage } from 'next'

import { Questions } from '@/lib/InterviewsdataTypes'

import CommonFAQs from '@/components/commonquestions'
import DefaultLayout from '@/components/layout/Layout'
import MainScreen from '@/components/layout/MainScreen'

interface Props {
  questions:Questions
}

const Commonquestions: NextPage<Props> = ({questions}) => {
  return (
    <DefaultLayout seoProps={{title:"F1 visa common questions"}}>
      <CommonFAQs questions={questions}/>
    </DefaultLayout>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  //get question from json
  const questions =  await import('@/lib/questions.json');
  const data = questions.default;
  return {
    props: {
      questions:data,
    },
  }
}

export default Commonquestions;