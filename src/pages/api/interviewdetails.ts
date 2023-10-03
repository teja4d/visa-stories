import { InterviewDataModel } from "models/interviewDataSchema";
import { NextApiRequest, NextApiResponse } from "next";

import connectDB from "@/database/db";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    await connectDB(); // Connect to your MongoDB

    const query = req.query.id?.toString() || '';

    // Fetch interview data from MongoDB based on the _id
    const interviewDetails = await InterviewDataModel.findOne({
      _id: query,
    });

    // Check if the interviewDetails exist
    if (interviewDetails) {
      res.status(200).json(interviewDetails);
    } else {
      res.status(404).json({ message: 'Interview data not found' });
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}