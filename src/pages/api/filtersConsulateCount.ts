import { NextApiRequest, NextApiResponse } from "next";

import firebaseAdmin from "@/lib/firebase/firebaseAdmin";
import {FilterProps, InterviewData } from "@/lib/InterviewsdataTypes";

module.exports = async function handler(
  req: NextApiRequest,
  res: NextApiResponse<FilterProps[]>
) {
  try {
    const db = firebaseAdmin;
    const ref = db.ref('visa-stories-api').orderByKey();
    const snapshot = await ref.once("value");
    const cities:InterviewData[] = snapshot.val(); 
    const citiesList = Object.values(cities).map((item) => item.interview_details.interview_city);
    const uniqueCities = [...new Set(citiesList)];
    const citiesCount:FilterProps[] = uniqueCities.filter(x => x !== '').map((city,index) => {
      return {
        count: citiesList.filter((item) => item === city).length,
        label: city,
        value: city,
        checked: false,
        id: index,
      };
      
    });
    res.status(200).json(citiesCount);
  } catch (error) {
    res.status(500);
  }
}