 export const education = {
  "clearInvisibleValues": "onHidden",
      "type": "panel",
      "name": "location",
      "title": "Education details",
      "elements": [{
        "type": "dropdown",
        "name": "us-university",
        "title": "Master's university",
        "choicesByUrl": {
          "url": "https://surveyjs.io/api/CountriesExample"
        }
      },
      {
        "type": "radiogroup",
        "name": "english-test",
        "title": "Language test scores",
        "choices": [ "IELTS", "Tofel","Dulingo","Other","Exempt" ],
        "colCount": 0,
        "isRequired": true
      },
      {
        "type": "text",
        "name": "english-score",
        "title": "Test scores",
        "visible": "false",
        "visibleIf": "{english-test} != 'Exempt'",
        "isRequired": true,
        "inputType":"number",
        "colCount": 0
      },
    {
      "type": "radiogroup",
      "name": "entrance-test",
      "title": "Entrance test scores",
      "choices": [ "GRE","Other","Exempt" ],
      "colCount": 0,
      "isRequired": true,
    },
    {
      "type": "text",
      "name": "english-score",
      "title": "Test scores",
      "visibleIf": "{entrance-test} != 'Exempt'",
      "inputType":"number",
      "colCount": 0,
      "isRequired": true,
    },
    {
      "type": "text",
      "name": "grad-score",
      "title": "Graduation scores",
      "inputType":"number",
      "colCount": 0,
      "isRequired": true,
    },
  ],
  "showQuestionNumbers": false
};