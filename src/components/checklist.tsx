import React from 'react'
import { BsCheck2, BsCheckCircle, BsCheckCircleFill } from 'react-icons/bs'

import { VisaDocuments } from '@/lib/InterviewsdataTypes'

type Props = {
  details:VisaDocuments[]
}

function CheckList({details}: Props) {
  return (
    <div className='mt-4 post-card xs:border-0 xs:p-3 flex-nowrap rounded border-0 border-gray-300 bg-white p-3 pt-6 lg:border lg:px-6 lg:pt-4'>
    <h2 className='text-center text-gray-700'>F1 Visa checklist</h2>
    <hr></hr>
    {details.map((x) => (
      <div className='m-2 flex flex-col justify-center rounded border-0 sm:border-0 lg:bg-white sm:bg-gray-100 p-2 lg:px-3 lg:block' key={x.id}>
        <h2 className="mb-2 text-lg text-center underline font-semibold text-gray-500">{x.documentName}</h2>
        <ul className="max-w-md space-y-1 text-gray-500 list-inside">
          {x.documentsList.map((y) => (
            <li className="flex items-center whitespace-nowrap" key={y.id}>
              <BsCheck2 color='green' className='text-xl mx-2' />
              {y.label}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>  
)
}
export default CheckList;