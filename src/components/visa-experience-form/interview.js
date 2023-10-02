export const interviewdetails = 
    {
      type: 'panel',
      name: 'Interview-details',
      title: 'Interview Details',
      elements: [
        {
          type: 'text',
          name: 'interview-date',
          title: 'Interview date',
          inputType: 'date',
          isRequired: true,
        },
        {
          type: 'dropdown',
          name: 'interview-city',
          title: 'Consulate',
          isRequired: true,
          startWithNewLine: false,
          choices: [
            {
              value: 'Chennai',
              text: 'Chennai',
            },
            {
              value: 'Hyderabad',
              text: 'Hyderabad',
            },
            {
              value: 'Kolkata',
              text: 'Kolkata',
            },
            {
              value: 'Mumbai',
              text: 'Mumbai',
            },
            {
              value: 'Delhi',
              text: 'Delhi',
            },
          ],
        },
        {
          type: 'text',
          name: 'visa-attempts',
          startWithNewLine: false,
          title: 'Visa attempts',
          inputType: 'number',
          isRequired: true,
        },
        {
          type: 'boolean',
          name: 'visa-outcome',
          startWithNewLine: false,
          title: 'Visa outcome',
          isRequired: true,
        },
      ],
    }
    