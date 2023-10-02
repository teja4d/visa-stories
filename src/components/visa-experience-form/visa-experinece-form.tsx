import React from 'react';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';

import 'survey-core/defaultV2.min.css';

import {newjson} from './newJson'

type VisaExperienceFormProps = {
  handleSubmit: () => void;
};

function VisaExperienceForm({ handleSubmit }: VisaExperienceFormProps) {
  const survey = new Model(newjson);
  survey.onComplete.add((_sender, options) => {
    handleSubmit();
    //print the output
    //console.log(survey.data)

  });

  survey.onUpdateQuestionCssClasses.add(function (survey, options) {
    const classes = options.cssClasses;
    if (options.question.getType() === 'text') {
      classes.root =
        'bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded focus:ring-blue-500 focus:border-blue-500 block w-full ';
    }
    if (options.question.getType() === 'checkbox') {
      classes.root =
        'border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 ';
    }
    if (options.question.title === "I20  university" || options.question.title === "US Consulate") {
      classes.root =
        'border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:border-blue-500 focus:ring-blue-500 ';
        classes.control =
        'p-2 sd-dropdown border-1 border-gray-300 rounded bg-gray-50 focus:ring-3 focus:border-blue-500 focus:ring-blue-500 ';
    }
  });

  return<Survey model={survey} />;
}

export default VisaExperienceForm;
