export const jobdetails = 
    {
      "clearInvisibleValues": "onHidden",
      type: 'panel',
      name: 'job-details',
      title: 'Job details',
      elements: [
        {
          "type": "radiogroup",
          "name": "job",
          "title": "Do you have work experience ?",
          "choices": [ "Yes","No" ],
          "colCount": 0,
          "isRequired": true,
        },
        {
          type: 'text',
          name: 'job-role',
          title: 'Job role',
          inputType: 'text',
          visibleIf:"{job} = 'Yes'",
          "colCount": 0,

        },
        {
          "type": "text",
          "name": "job-experience",
          "title": "Job experience",
          "visibleIf": "{job} = 'Yes'",
          "inputType":"number",
          "colCount": 0,
          "isRequired": true,
        },
        
        ]
    }