import { NextApiRequest, NextApiResponse } from "next";

import { FilterProps } from "@/lib/InterviewsdataTypes";

import fetchVisaOutcomesCount from "@/utilities/outcomeHelperFunction";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FilterProps[]>
) {
  try {
    const visaOutcomesCount = await fetchVisaOutcomesCount();

    res.status(200).json(visaOutcomesCount);
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500);
  }
}