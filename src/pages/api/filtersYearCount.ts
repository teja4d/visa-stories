import { NextApiRequest, NextApiResponse } from "next";

import firebaseAdmin from "@/lib/firebase/firebaseAdmin";
import { FilterProps, InterviewData } from "@/lib/InterviewsdataTypes";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FilterProps[]|Error>
) {
  try {
    const db = firebaseAdmin;
    const ref = db.ref("visa-stories-api").orderByKey();
    const snapshot = await ref.once("value");
    
    // Get all unique interview cities with count
    const cities: InterviewData[] = snapshot.val();
    const citiesList = Object.values(cities).map(
      (item) => new Date(item.interview_details.interview_date).getFullYear().toString()
    );
    const uniqueCities = [...new Set(citiesList)];
    
    const citiesCount: FilterProps[] = uniqueCities
      .filter((x) => x === "2022" || x === "2023")
      .map((city, index) => ({
        count: citiesList.filter((item) => item === city).length,
        label: city !== "0" ? city : "Others",
        value: city,
        checked: false,
        id: index,
      }));

    res.status(200).json(citiesCount);
  } catch (error) {
    res.status(500)
  }
}
