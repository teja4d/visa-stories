import { InterviewDataFields, InterviewDataModel } from "models/InterviewDataSchema";

import connectDB from "@/database/db";

async function fetchInterviewDataWithPagination(offset: string, pageSize: number): Promise<InterviewDataFields[]> {
  try {
        await connectDB(); // Connect to your MongoDB
    // Use Mongoose to fetch data from MongoDB with pagination
    const interviewsList = await InterviewDataModel
      .find()
      .sort({ _id: 1 }) // Sort by _id in ascending order
      .skip(parseInt(offset, 10))
      .limit(pageSize);

    return JSON.parse(JSON.stringify(interviewsList));
    
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export default fetchInterviewDataWithPagination;