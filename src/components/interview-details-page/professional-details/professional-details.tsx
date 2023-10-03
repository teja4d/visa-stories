import { EducationDetailsFields, JobDetailsFields } from 'models/interviewDataSchema';
import dynamic from 'next/dynamic';
import React from 'react';

import CardHome from '@/components/card-home/card-home';

interface Props {
  professionalDetails: JobDetailsFields;
  educationdetails: EducationDetailsFields;
}

const Table = dynamic(() => import('./table'));

function ProfessionalDetails({ educationdetails }: Props) {
  return (
    <CardHome>
      <Table educationdetails={educationdetails} />
    </CardHome>
  );
}

export default ProfessionalDetails;
