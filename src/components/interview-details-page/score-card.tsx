import { EducationDetailsFields, ExamDetailsFields, JobDetailsFields } from 'models/interviewDataSchema';
import React from 'react';

type Props = {
  examDetails: ExamDetailsFields;
  jobDetails: JobDetailsFields;
  graduateDetails: EducationDetailsFields;
  visa_attempts:number
};

function Scorecard({ examDetails, jobDetails, graduateDetails,visa_attempts }: Props) {

  return (
    <div className='flex justify-between flex-wrap'>
      <ScoreBlock value={visa_attempts} text='Visa attempts' border />
      <ScoreBlock
        value={examDetails.english_test_score}
        text={examDetails.english_test_type}
        border
      />
      <ScoreBlock
        value={
          examDetails.exam_score === '0' ? 'Exempt' : examDetails.exam_score
        }
        text={
          examDetails.exam_type === 'Exempt' ? 'GRE' : examDetails.exam_type
        }
        border
      />
      <ScoreBlock value={graduateDetails.grad_gpa} text='Grad score'/>
      {jobDetails &&
      <ScoreBlock
        value={!jobDetails.job_years ? 0 : jobDetails.job_years}
        text='Job experience'
        showYear
      />}
    </div>
  );
}

const ScoreBlock = ({
  value,
  text,
  showYear,
  border=false
}: {
  value: number | string;
  text: string;
  showYear?: boolean;
  border?: boolean;
}) => {
  return (
    <div className='flex flex-col text-sm justify-center basis-1/3 lg:basis-1/5 xs:basis-1/3'>
      <p className="text-start lg:text-sm text-sm font-semibold">
        {value} 
        {showYear ? (
          <span>
            <small className='text-sm text-gray-600 font-normal'> years</small>
          </span>
        ) : null}
      </p>
      <span className="text-start text-sm my-1 lg:text-xs xs:text-sm text-gray-400">
        {text}
      </span>
      {border ? <hr className="my-2 block xs:block lg:hidden"></hr> : null}
    </div>
  );
};

export default Scorecard;
