import { InterviewDataFields } from "models/InterviewDataSchema";
import { NextApiRequest, NextApiResponse } from "next";

import fetchInterviewDataWithPagination from "@/utilities/intervieslistHelperFunction";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewDataFields[] | Error>
) {
  try {
    const pageSize = 10;
    const offset = req.query.offset && typeof req.query.offset === "string" ? req.query.offset : "0";
    const interviewsList = await fetchInterviewDataWithPagination(offset, pageSize);
    res.status(200).json(interviewsList);
  } catch (error) {
    console.error(error);
    res.status(500);
  }
}