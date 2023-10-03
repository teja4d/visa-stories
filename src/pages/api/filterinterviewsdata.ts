import { InterviewDataFields, InterviewDataModel } from 'models/InterviewDataSchema';
import { NextApiRequest, NextApiResponse } from 'next';

import connectDB from '@/database/db';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewDataFields[]>
) {
  try {
    await connectDB(); // Connect to your MongoDB

    const consulate =
      req.query.consulate && typeof req.query.consulate === 'string'
        ? req.query.consulate
        : '';
    // Split at ,
    const consulateList = consulate.split(',');
    const outcome =
      req.query.outcome && typeof req.query.outcome === 'string'
        ? req.query.outcome
        : '';
    // Split at ,
    const outcomeList = outcome.split(',');
    const years =
      req.query.year && typeof req.query.year === 'string'
        ? req.query.year
        : '';
    // Split at ,
    const yearsList = years.split(',');

    const jobList =
      req.query.job && typeof req.query.job === 'string'
        ? req.query.job
        : '';
    const search =
      req.query.search && typeof req.query.search === 'string'
        ? req.query.search
        : '';

    // Fetch interview data from MongoDB
    const interviewDataList = await InterviewDataModel.find();

    // Initialize the interviewsList
    let interviewsList: InterviewDataFields[] = [];

    // Iterate through the MongoDB results and format the data
    interviewDataList.forEach((item) => {
      const user: InterviewDataFields = {
        _id: item._id,//.toString(), // Convert ObjectId to string
        interview_details: item.interview_details,
        exam_details: item.exam_details,
        education_details: item.education_details,
        job_details: item.job_details,
        conversations: item.conversations,
      };
      interviewsList.push(user);
    });

    // Filter by consulate
    if (consulateList.length > 0 && consulate !== 'All' && consulate !== 'undefined') {
      interviewsList = interviewsList.filter((item) =>
        consulateList.includes(item.interview_details.interview_city)
      );
    }

    // Filter by outcome
    if (outcomeList.length > 0 && outcome !== 'All' && outcome !== 'undefined') {
      interviewsList = interviewsList.filter((item) =>
        outcomeList.includes(item.interview_details.interview_outcome)
      );
    }

    // Filter by years
    if (yearsList.length > 0 && years !== 'All' && years !== 'undefined') {
      interviewsList = interviewsList.filter((item) =>
        yearsList.includes(item.interview_details.interview_date.getFullYear().toString())
      );
    }

    // Filter by search
    if (search !== '' && search !== 'All' && search !== 'undefined') {
      interviewsList = interviewsList.filter((item) =>
        item.interview_details.university.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by jobList
    if (jobList !== '' && jobList !== 'All' && jobList !== 'undefined') {
      if (jobList === '0') {
        interviewsList = interviewsList.filter((item) => +item.job_details.job_years === 0);
      } else {
        const [minDuration, maxDuration] = jobList.split(',').map(Number);
        interviewsList = interviewsList.filter((item) =>
          +item.job_details.job_years >= minDuration && +item.job_details.job_years <= maxDuration
        );
      }
    }

    res.status(200).json(interviewsList);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500);
  }
}
