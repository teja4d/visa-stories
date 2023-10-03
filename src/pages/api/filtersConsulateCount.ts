import { NextApiRequest, NextApiResponse } from "next";

import { FilterProps } from "@/lib/InterviewsdataTypes";

import fetchCitiesCount from "@/utilities/consulateHelperFunction";


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FilterProps[]>
) {
  try {
    const citiesCount = await fetchCitiesCount();
    res.status(200).json(citiesCount);
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500)
  }
}
