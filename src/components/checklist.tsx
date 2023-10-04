import React from 'react';

import { VisaDocuments } from '@/lib/InterviewsdataTypes';

type Props = {
  details: VisaDocuments[];
};

function CheckList({ details }: Props) {
  return (
    <div className="mt-4 max-w-7xl mx-auto bg-white p-4 rounded">
      <h1 className="text-3xl font-semibold mb-6">F1 Visa Checklist</h1>
      {details.map((x) => (
        <div className="mb-4" key={x.id}>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">{x.documentName}</h2>
          <ul className="max-w-md space-y-2 text-gray-700 list-inside">
            {x.documentsList.map((y,i) => (
              <li className="flex items-center px-4" key={y.id}>
                {/* <TiDocumentText className="text-green-500 text-xl mr-2" /> */}
                <span>{i+1}. {y.label}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default CheckList;
