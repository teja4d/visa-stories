import { NextApiRequest, NextApiResponse } from "next";

import firebaseAdmin from "@/lib/firebase/firebaseAdmin";
import { InterviewData } from "@/lib/InterviewsdataTypes";


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InterviewData[]>
) {
  try {
    const db = firebaseAdmin;
    const pageSize = 10;
    const offset = req.query.offset && typeof req.query.offset === "string" ? req.query.offset : "0";
    //add limit and offset to ref
    const ref = db.ref("visa-stories-api")
      .orderByKey()
      .startAt(offset)
      .limitToFirst(pageSize);
    const snapshot = await ref.once("value");

    const interviewsList: InterviewData[] = [];
    snapshot.forEach((childSnapshot) => {
      const user: InterviewData = {
        id: childSnapshot.val().id,
        interview_details: childSnapshot.val().interview_details,
        exam_details: childSnapshot.val().exam_details,
        education_details: childSnapshot.val().education_details,
        job_details: childSnapshot.val().job_details,
        conversation: childSnapshot.val().conversations
      }
      interviewsList.push(user);
    }
    );
    res.status(200).json(interviewsList);
  } catch (error) {
    res.status(500);
  }
}
