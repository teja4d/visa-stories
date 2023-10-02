import {conversation} from './conversation'
import{education} from './education'
import {interviewdetails} from './interview';
import{jobdetails} from './job'
export const json = {
  title: 'Visa experience form',
  description:
    'Thank you for your interest. Please fill out the form',
  //"logo": "https://api.surveyjs.io/private/Surveys/files?name=b4b071f2-c1f1-4887-a1de-8323825141b6",
  questionErrorLocation: 'bottom',
  logoHeight: '10px',
  logoFit: 'cover',
  logoPosition: 'right',
  elements: [
    interviewdetails,
    education,
    conversation,
    jobdetails

  ],
  showQuestionNumbers: false,
  completeText: 'Send',
  widthMode: 'static',
  width: '800px',
};