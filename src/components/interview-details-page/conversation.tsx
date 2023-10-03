import { InterviewConversationDetailFields } from 'models/interviewDataSchema';
import React, { useState } from 'react';

interface Props {
  conversation: InterviewConversationDetailFields[];
}

function Conversation({ conversation }: Props) {
  
  const [showMore, setShowMore] = useState(false);
  const MAX_MESSAGES = 4;
  return (
    <div className='container mx-auto'>
      <div className='text-gray-800'>
        {conversation?.slice(0, MAX_MESSAGES).map((x, i) => (
          <React.Fragment key={i}>
            <p className='font-semibold text-black text-xs lg:text-sm xs:text-sm'>{x.vo}</p>
            <p className='text-gray-800 lg:text-gray-600 sm:text-gray-800 text-xs lg:text-sm xs:text-sm mb-1'>{x.me}</p>
          </React.Fragment>
        ))}
        {conversation?.length > MAX_MESSAGES && !showMore && (
          <button
            className='text-blue-500 hover:underline text-xs'
            onClick={() => setShowMore(true)}
          >
            Show More
          </button>
        )}
        {showMore &&
          conversation?.slice(MAX_MESSAGES).map((x, i) => (
            <React.Fragment key={i}>
              <p className='font-semibold text-xs lg:text-sm xs:text-sm'>{x.vo}</p>
              <p className='text-gray-500 text-xs lg:text-sm xs:text-sm mb-1'>{x.me}</p>
            </React.Fragment>
          ))}
      </div>
    </div>
  );
}

export default Conversation;
