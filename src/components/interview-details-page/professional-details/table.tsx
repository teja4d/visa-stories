import { EducationDetailsFields } from 'models/InterviewDataSchema';
import React from 'react';


interface Props {
  educationdetails: EducationDetailsFields;
}

function Table({ educationdetails }: Props) {
  return (
    <div className='w-full px-6 py-2'>
      <table className='w-full'>
        <tbody>
          <tr>
            <td className='w-2/6  text-gray-400 '>Graduate College: </td>
            <td className='w-2/6 font-bold'>
              {educationdetails.grad_institute}
            </td>
          </tr>
          <tr>
            <td className='w-2/6  text-gray-400 '>Graduate Level: </td>
            <td className='text-black-400  w-2/6 font-bold'>
              {educationdetails.grad_level}
            </td>
          </tr>
          <tr>
            <td className='w-2/6  text-gray-400 '>Graduate Major: </td>
            <td className='text-black-400  w-2/6 font-bold'>
              {educationdetails.grad_major}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Table;
