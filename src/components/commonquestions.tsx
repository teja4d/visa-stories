import React, { useState } from 'react'

import { Questions } from '@/lib/InterviewsdataTypes';
import { BiPlusCircle } from 'react-icons/bi';
import { AiOutlinePlusCircle } from 'react-icons/ai';

type Props = {
  questions:Questions[]
}

type FAQProps = {
  question:string,
  answer:string
}
function CommonFAQs({questions}:Props) {
  return (
    <div className='mt-4 post-card xs:p-3 flex-nowrap bg-white p-3 pt-6 mx-auto max-w-7xl lg:px-6 lg:pt-4'>
       <FAQs faqData={questions.questions}></FAQs>
  </div> 
  )
}

const FAQItem = ({ question, answer }: FAQProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAnswer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="mb-4">
      <button
        className={`flex w-full justify-between items-center bg-white p-4 rounded shadow focus:outline-none ${isOpen ? 'border-b-2 border-blue-200' : ''}`}
        onClick={toggleAnswer}
      >
        <span className="text-lg text-start">{question}</span>
        <span className="text-gray-600 text-lg text-sky-400">{isOpen ? '-' : <AiOutlinePlusCircle/>}</span>
      </button>
      {isOpen && (
        <div className="mt-2 px-4 py-2 bg-white ">
          <p className='text-gray-600'>{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQs = ({ faqData }:{faqData:Questions[]}) => {
  return (
    <div className="mx-auto">
      <h1 className="text-3xl font-semibold mb-8">Frequently Asked Questions</h1>
      {faqData.map((faq,index) => (
        <FAQItem key={index} question={faq.question} answer={faq.answer}  />
      ))}
    </div>
  );
};

//export default FAQs;

export default CommonFAQs;
