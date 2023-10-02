import { NextApiRequest, NextApiResponse } from "next";

import firebaseAdmin from "@/lib/firebase/firebaseAdmin";
import { InterviewData } from "@/lib/InterviewsdataTypes";

import { InterviewsListProps } from "@/pages/f1visa";

module.exports = async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewsListProps[]>
) {
  try {
    const db = firebaseAdmin;
    const ref = db.ref('visa-stories-api').orderByKey();
    const searchKey = req.query.search;
    //convert to string
    const searchKeyString = searchKey?.toString() || "";
    const snapshot = await ref.once("value");
    //get all universties with contains the give string
    const universities: InterviewData[] = snapshot.val();
    const universitiesData = Object.values(universities).map((item) => item.interview_details);
    const universitiesList: InterviewsListProps[] = universitiesData.filter((item) => item.university.toLowerCase().includes(searchKeyString.toLowerCase() || " ")).map
      ((item, index) => {
        return {
          id: index,
          interview_details: item,
        };
      });
    res.status(200).json(universitiesList);
  } catch (error) {
    res.status(500);
  }
}