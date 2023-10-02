import dynamic from 'next/dynamic';
import React from 'react';

import CardHome from '@/components/card-home/card-home';
import { EducationDetails, JobDetails } from '@/components/f1home/f1home';

interface Props {
  professionalDetails: JobDetails;
  educationdetails: EducationDetails;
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
