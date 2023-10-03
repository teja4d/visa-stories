import { InterviewDataModel } from "models/interviewDataSchema";
import { NextApiRequest, NextApiResponse } from "next";

import { FilterProps } from "@/lib/InterviewsdataTypes";

import connectDB from "@/database/db";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FilterProps[]>
) {
  try {
    await connectDB(); // Connect to your MongoDB

    // Fetch interview data from MongoDB
    const interviewDataList = await InterviewDataModel.find();

    // Get all unique visa outcomes and count them
    const visaOutcomesList = interviewDataList.map(
      (item) => item.interview_details.interview_outcome
    );
    const uniqueVisaOutcomes = [...new Set(visaOutcomesList)];

    const visaOutcomesCount: FilterProps[] = uniqueVisaOutcomes
      .filter((outcome) => outcome !== '')
      .map((outcome, index) => ({
        count: visaOutcomesList.filter((item) => item === outcome).length,
        label: outcome,
        value: outcome,
        checked: false,
        id: index,
      }));

    res.status(200).json(visaOutcomesCount);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500);
  }
}
