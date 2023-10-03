import { EducationDetailsFields, JobDetailsFields } from 'models/InterviewDataSchema';
import dynamic from 'next/dynamic';
import React from 'react';

//import CardHome from '@/components/card-home/card-home';

interface Props {
  professionalDetails: JobDetailsFields;
  educationdetails: EducationDetailsFields;
}

const Table = dynamic(() => import('./table'));

function ProfessionalDetails({ educationdetails }: Props) {
  return (
    <>
      <Table educationdetails={educationdetails} />
    </>
  );
}

export default ProfessionalDetails;
