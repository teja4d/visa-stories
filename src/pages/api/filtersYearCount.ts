import { NextApiRequest, NextApiResponse } from "next";

import { FilterProps } from "@/lib/InterviewsdataTypes";

import fetchYearsCount from "@/utilities/yearcountHelperFunction";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FilterProps[] | Error>
) {
  try {
    const yearsCount = await fetchYearsCount();

    res.status(200).json(yearsCount);
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500);
  }
}