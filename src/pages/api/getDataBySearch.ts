import { InterviewDataFields,InterviewDataModel } from "models/interviewDataSchema";
import { NextApiRequest, NextApiResponse } from "next";

import connectDB from "@/database/db";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await connectDB(); // Connect to your MongoDB

    const searchKey = req.query.search?.toString().toLowerCase() || '';

    // Fetch interview data from MongoDB based on the university field
    const universitiesList = await InterviewDataModel.find({
      'interview_details.university': { $regex: searchKey, $options: 'i' }, // Case-insensitive search
    });

    // Check if any universities match the search criteria
    if (universitiesList.length > 0) {
      const formattedUniversitiesList = universitiesList.map((item) => ({
        _id: item._id.toString(), // Convert ObjectId to string
        interview_details: item.interview_details as InterviewDataFields['interview_details'],
      }));
      res.status(200).json(formattedUniversitiesList);
    } else {
      res.status(404).json({ message: 'No matching universities found' });
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}
