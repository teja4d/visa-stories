import React from 'react'
import {RxDotFilled} from 'react-icons/rx'

import { Questions } from '@/lib/InterviewsdataTypes';

type Props = {
  questions:Questions
}

function CommonFAQs({questions}:Props) {
  return (
    <div className='mt-4 post-card xs:border-0 xs:p-3 flex-nowrap rounded border-0 border-gray-300 bg-white p-3 pt-6 lg:border lg:px-6 lg:pt-4'>
    <h2 className='text-center text-gray-700'>F1 common visa questions</h2>
    <hr></hr>
      <div className='m-2 flex flex-col align-top rounded border-0 sm:border-0 lg:bg-white sm:bg-gray-100 p-2 lg:px-3 lg:block' >
        <ul className=" space-y-1 text-gray-500 list-inside">
          {questions.questions.map((y,i) => (
           <React.Fragment key={i}>
            <li className="flex items-center py-1" >
             <span>
               <RxDotFilled color='green' className='text-xl mx-2' />
             </span>
            <span>
            {y}
            </span>
            </li>
            <hr></hr>
           </React.Fragment>
          ))}
        </ul>
      </div>
  </div> 
  )
}

export default CommonFAQs;
