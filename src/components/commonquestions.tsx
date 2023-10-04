import React, { useState } from 'react'
import {RxDotFilled} from 'react-icons/rx'

import { Questions } from '@/lib/InterviewsdataTypes';

type Props = {
  questions:Questions
}

type FAQProps = {
  question:string
}
function CommonFAQs({questions}:Props) {
  return (
    <div className='mt-4 post-card xs:p-3 flex-nowrap bg-white p-3 pt-6 mx-auto max-w-7xl lg:px-6 lg:pt-4'>
       <FAQs faqData={questions.questions}></FAQs>
  </div> 
  )
}

const FAQItem = ({ question }:FAQProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAnswer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="mb-4">
      <button
        className="flex w-full justify-between items-center bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 focus:outline-none"
        onClick={toggleAnswer}
      >
        <span className="text-lg text-start">{question}</span>
        <span className="text-gray-600">{isOpen ? '-' : '+'}</span>
      </button>
      
    </div>
  );
};

const FAQs = ({ faqData }:{faqData:string[]}) => {
  return (
    <div className="mx-auto">
      <h1 className="text-3xl font-semibold mb-8">Frequently Asked Questions</h1>
      {faqData.map((faq:string, index:number) => (
        <FAQItem key={index} question={faq}  />
      ))}
    </div>
  );
};

//export default FAQs;

export default CommonFAQs;
// {isOpen && (
//   <div className="mt-2 px-4 py-2 bg-white rounded-lg shadow-md">
//     {/* <p>{"Hello"}</p> */}
//   </div>
// )}