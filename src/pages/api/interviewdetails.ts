import { NextApiRequest, NextApiResponse } from "next";

import firebaseAdmin from "@/lib/firebase/firebaseAdmin";
import { InterviewData } from "@/lib/InterviewsdataTypes";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewData>
) {
  try {
    const db = firebaseAdmin;
    const query = req.query.id?.toString() || "";
    const ref = db.ref("visa-stories-api").orderByChild('id').equalTo(query)
    const snapshot = await ref.once("value");
    const interviewDetails = snapshot.val();
    // Check if the interviewDetails exist
    if (interviewDetails) {
      interviewDetails.id = query;
      res.status(200).json(interviewDetails);
    } else {
      res.status(404);
    }
  } catch (error) {
    res.status(500).end();
  }
}
