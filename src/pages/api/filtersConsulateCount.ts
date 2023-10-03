import { InterviewDataModel } from "models/InterviewDataSchema";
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

    // Get all unique interview cities and count them
    const citiesList = interviewDataList.map(
      (item) => item.interview_details.interview_city
    );
    const uniqueCities = [...new Set(citiesList)];

    const citiesCount: FilterProps[] = uniqueCities
      .filter((city) => city !== '')
      .map((city, index) => ({
        count: citiesList.filter((item) => item === city).length,
        label: city,
        value: city,
        checked: false,
        id: index,
      }));

    res.status(200).json(citiesCount);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500);
  }
}
