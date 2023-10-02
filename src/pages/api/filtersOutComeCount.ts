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
    //get all unique interview visaOutCome with count
    const visaOutCome:InterviewData[] = snapshot.val();
    const visaOutComeList = Object.values(visaOutCome).map((item) => item.interview_details.interview_outcome);
    const uniquevisaOutCome = [...new Set(visaOutComeList)];
    const visaOutComeCount:FilterProps[] = uniquevisaOutCome.filter(x=> x!=='').map((city,index) => {
      return {
        count: visaOutComeList.filter((item) => item === city).length,
        label:  city,
        value: city,
        checked: false,
        id: index,
      };
    });
    res.status(200).json(visaOutComeCount);
  } catch (error) {
    res.status(500);
  }
}