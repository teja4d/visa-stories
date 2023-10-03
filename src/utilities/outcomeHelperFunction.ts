import { InterviewDataModel } from "models/InterviewDataSchema";

import { FilterProps } from "@/lib/InterviewsdataTypes";

import connectDB from "@/database/db";

async function fetchVisaOutcomesCount() {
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
      .filter((outcome) => outcome !== "")
      .map((outcome, index) => ({
        count: visaOutcomesList.filter((item) => item === outcome).length,
        label: outcome,
        value: outcome,
        checked: false,
        id: index,
      }));

    return visaOutcomesCount;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
}

export default fetchVisaOutcomesCount;