import { InterviewDataFields, InterviewDataModel } from "models/InterviewDataSchema";
import { NextApiRequest, NextApiResponse } from "next";

import connectDB from "@/database/db";



export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewDataFields[] | Error >
) {
  try {
    connectDB();
    const pageSize = 10;
    const offset = req.query.offset && typeof req.query.offset === "string" ? req.query.offset : "0";
    // Use Mongoose to fetch data from MongoDB
    const interviewsList = await InterviewDataModel
      .find()
      .skip(parseInt(offset, 10))
      .limit(pageSize);

    res.status(200).json(interviewsList);
  } catch (error) {
    console.error(error);
    res.status(500)
  }
}
