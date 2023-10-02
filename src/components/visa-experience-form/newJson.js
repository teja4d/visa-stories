export const newjson = {
  "pages": [
   {
    "name": "page1",
    "title": "Visa interview details",
    "elements": [
     {
      "type": "panel",
      "name": "question8",
      "elements": [
       {
        "type": "text",
        "name": "interview-date",
        "title": "Visa interview date",
        "hideNumber": true,
        "isRequired": true,
        "inputType": "date",
        "placeholder": "05/06/2023"
       },
       {
        "type": "text",
        "name": "visa-attempts",
        "title": "Visa attempts",
        "hideNumber": true,
        "isRequired": true,
        "inputType": "number",
        "min": 0,
        "placeholder": "Visa attempt number"
       },
       {
        "type": "dropdown",
        "name": "consulate",
        "title": "US Consulate",
        "hideNumber": true,
        "isRequired": true,
        //"cssClass":"input-field",
        "choices": [
         {
          "value": "Item 3",
          "text": "Chennai"
         },
         {
          "value": "Citroen",
          "text": "Delhi"
         },
         {
          "value": "Item 5",
          "text": "Hyderabad"
         },
         {
          "value": "Item 1",
          "text": "Kolkata"
         },
         {
          "value": "Item 2",
          "text": "Mumbai"
         },
         {
          "value": "Item 4",
          "text": "Others"
         }
        ],
        "placeholder": "Select consulate"
       },
       {
        "type": "boolean",
        "name": "visa_outcome",
        "title": "Visa outcome",
        "hideNumber": true,
        "isRequired": true,
        "labelTrue": "Rejected",
        "labelFalse": "Approved"
       }
      ],
      "title": "Interview details"
     },
     {
      "type": "panel",
      "name": "panel1",
      "elements": [
       {
        "type": "dropdown",
        "name": "university",
        "title": "I20  university",
        "placeholder": "Select your master's university",
        "hideNumber": true,
        "isRequired": true,
        "choices": [
         "Item 1",
         "Item 2",
         "Item 3"
        ]
       },
       {
        "type": "text",
        "name": "ug_score",
        "title": "Under graduation scores",
        "hideNumber": true,
        "isRequired": true,
        "inputType": "number",
        "placeholder": "Example: 67 or 6.5"
       },
       {
        "type": "radiogroup",
        "name": "eng_type",
        "title": "Language test  type",
        "hideNumber": true,
        "isRequired": true,
        "choices": [
         {
          "value": "Item 1",
          "text": "IELTS"
         },
         {
          "value": "Item 2",
          "text": "TOFEL"
         },
         {
          "value": "Item 3",
          "text": "Dulingo"
         },
         {
          "value": "Item 4",
          "text": "Others"
         }
        ],
        "showNoneItem": true,
        "colCount": 5
       },
       {
        "type": "text",
        "name": "eng_score",
        "visible": false,
        "visibleIf": "{eng_type} <> 'none'",
        "title": "Test scores",
        "hideNumber": true,
        "isRequired": true,
        "inputType": "number"
       },
       {
        "type": "radiogroup",
        "name": "entrance_test",
        "title": "Entrance test scores",
        "hideNumber": true,
        "isRequired": true,
        "choices": [
         {
          "value": "Item 1",
          "text": "GRE"
         },
         {
          "value": "Item 2",
          "text": "Others"
         }
        ],
        "showNoneItem": true,
        "colCount": 5
       },
       {
        "type": "text",
        "name": "entrance_score",
        "visible": false,
        "visibleIf": "{entrance_test} <> 'none'",
        "title": "Test scores",
        "hideNumber": true,
        "isRequired": true,
        "inputType": "number"
       }
      ],
      "title": "Education details",
      "isRequired": true,
      "indent": 3
     },
     {
      "type": "panel",
      "name": "panel2",
      "elements": [
       {
        "type": "boolean",
        "name": "job_exp",
        "title": "Do you have job experience ?",
        "hideNumber": true,
        "isRequired": true
       },
       {
        "type": "text",
        "name": "job_role",
        "visibleIf": "{job_exp} = true",
        "title": "Job role",
        "hideNumber": true,
        "isRequired": true
       },
       {
        "type": "text",
        "name": "job_years",
        "visibleIf": "{job_exp} = true",
        "title": "Job experience",
        "hideNumber": true,
        "isRequired": true,
        "inputType": "number"
       }
      ],
      "title": "Job details"
     },
     {
      "type": "panel",
      "name": "panel3",
      //"title": "Visa interview conversation",
      "elements": [
       {
        "type": "matrixdynamic",
        "name": "question11",
        "title": "Visa interview conversation:",
        "hideNumber": true,
        "verticalAlign": "top",
        "columns": [
         {
          "name": "Visa officer",
          "cellType": "text"
         },
         {
          "name": "My answer",
          "cellType": "text"
         }
        ],
        
        "allowRemoveRows": true,
        "rowCount": 1,
        "maxRowCount": 10,
        "addRowText": "Add new line"
       },
      ], 
     },
     {
      "type": "text",
      "name": "question12",
      "title": "Any suggestions ?",
      "hideNumber": true
     }
    ],
   // "description": "Visa interview dateInterview  details"
   }
  ]
 }